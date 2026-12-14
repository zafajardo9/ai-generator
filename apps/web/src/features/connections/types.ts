export type ProviderId = 'openai' | 'anthropic' | 'deepseek' | 'custom' | 'mock'

export interface ProviderInfo {
  id: ProviderId
  label: string
  supports: string[]
  requiresKey: boolean
  defaultBaseUrl: string
  defaultImageModel?: string
  defaultTextModel?: string
}

export interface Connection {
  id: string
  provider: ProviderId
  label: string
  baseUrl: string | null
  imageModel: string | null
  textModel: string | null
  hasKey: boolean
  createdAt: string
  updatedAt: string
}
