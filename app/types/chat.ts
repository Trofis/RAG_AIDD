export interface Citation {
  id: string
  title: string
  snippet: string
  url: string
}

export interface TextPart {
  type: 'text'
  text: string
}

export interface DocumentPart {
  type: 'document'
  filename: string
  preview: string
  fullText: string
  pageCount?: number
}

export type MessagePart = TextPart | DocumentPart

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  parts: MessagePart[]
  metadata?: {
    citations?: Citation[]
  }
}

export type ChatStatus = 'ready' | 'submitted' | 'streaming' | 'error' | 'uploading'
