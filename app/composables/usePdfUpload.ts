interface UploadResult {
  filename: string
  content: string
  pageCount: number
}

const MAX_SIZE = 10 * 1024 * 1024 // 10 MB

export function usePdfUpload() {
  const isUploading = ref(false)
  const toast = useToast()

  async function uploadPdf(file: File): Promise<UploadResult | null> {
    if (file.type !== 'application/pdf') {
      toast.add({
        title: 'Invalid file type',
        description: 'Please select a PDF file.',
        icon: 'i-lucide-alert-triangle',
        color: 'error'
      })
      return null
    }

    if (file.size > MAX_SIZE) {
      toast.add({
        title: 'File too large',
        description: 'Maximum file size is 10 MB.',
        icon: 'i-lucide-alert-triangle',
        color: 'error'
      })
      return null
    }

    isUploading.value = true

    try {
      const formData = new FormData()
      formData.append('file', file)

      const result = await $fetch<UploadResult>('/api/upload', {
        method: 'POST',
        body: formData
      })

      toast.add({
        title: 'Document loaded',
        description: `${result.filename} (${result.pageCount} page${result.pageCount !== 1 ? 's' : ''}) processed.`,
        icon: 'i-lucide-file-check',
        color: 'success'
      })

      return result
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Upload failed'
      toast.add({
        title: 'Upload failed',
        description: message,
        icon: 'i-lucide-alert-circle',
        color: 'error'
      })
      return null
    } finally {
      isUploading.value = false
    }
  }

  return {
    isUploading: readonly(isUploading),
    uploadPdf
  }
}
