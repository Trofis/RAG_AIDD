export interface Citation {
  id: string
  title: string
  snippet: string
  url: string
}

export interface MessagePart {
  type: 'text'
  text: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  parts: MessagePart[]
  metadata?: {
    citations?: Citation[]
  }
}

export type ChatStatus = 'ready' | 'submitted' | 'streaming' | 'error'
