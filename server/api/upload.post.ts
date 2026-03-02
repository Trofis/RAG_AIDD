import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10 MB
const DOCUMENTS_DIR = join(process.cwd(), 'server/data/documents')

export default defineEventHandler(async (event) => {
  const formData = await readMultipartFormData(event)

  if (!formData || formData.length === 0) {
    throw createError({ statusCode: 400, statusMessage: 'No file provided' })
  }

  const file = formData.find(part => part.name === 'file')

  if (!file || !file.data) {
    throw createError({ statusCode: 400, statusMessage: 'No file field found' })
  }

  if (file.type !== 'application/pdf') {
    throw createError({ statusCode: 400, statusMessage: 'Only PDF files are accepted' })
  }

  if (file.data.length > MAX_FILE_SIZE) {
    throw createError({ statusCode: 413, statusMessage: 'File exceeds 10 MB limit' })
  }

  try {
    const blob = new Blob([file.data], { type: 'application/pdf' })
    const loader = new PDFLoader(blob, { splitPages: false })
    const docs = await loader.load()

    const content = docs.map(doc => doc.pageContent).join('\n\n')
    const pageCount = docs[0]?.metadata?.pdf?.totalPages ?? docs.length
    const originalName = file.filename || 'document.pdf'

    // Save markdown to disk
    const baseName = originalName.replace(/\.pdf$/i, '')
    const mdFilename = `${baseName}.md`
    await mkdir(DOCUMENTS_DIR, { recursive: true })
    await writeFile(join(DOCUMENTS_DIR, mdFilename), content, 'utf-8')

    return {
      filename: originalName,
      content,
      pageCount
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    throw createError({ statusCode: 422, statusMessage: `Failed to parse PDF: ${message}` })
  }
})
