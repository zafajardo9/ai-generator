export type GenerationType = 'image' | 'video' | 'text'
export type GenerationStatus = 'queued' | 'running' | 'succeeded' | 'failed'

export interface ConnectorInfo {
  id: string
  label: string
  supports: GenerationType[]
  configured: boolean
}

export interface Generation {
  id: string
  projectId: string | null
  type: GenerationType
  connector: string
  prompt: string
  status: GenerationStatus
  error: string | null
  resultUrl: string | null
  resultText: string | null
  mimeType: string | null
  createdAt: string
  updatedAt: string
}
