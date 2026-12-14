import type { GenerationType } from './types'

export type ProviderId = 'openai' | 'anthropic' | 'deepseek' | 'custom' | 'mock'

export interface ProviderMeta {
  id: ProviderId
  label: string
  supports: GenerationType[]
  requiresKey: boolean
  defaultBaseUrl: string
  defaultImageModel?: string
  defaultTextModel?: string
}

export const PROVIDERS: ProviderMeta[] = [
  {
    id: 'openai',
    label: 'OpenAI',
    supports: ['image', 'text'],
    requiresKey: true,
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultImageModel: 'gpt-image-1',
    defaultTextModel: 'gpt-4o-mini',
  },
  {
    id: 'anthropic',
    label: 'Anthropic',
    supports: ['text'],
    requiresKey: true,
    defaultBaseUrl: 'https://api.anthropic.com',
    defaultTextModel: 'claude-3-5-sonnet-latest',
  },
  {
    id: 'deepseek',
    label: 'DeepSeek',
    supports: ['text'],
    requiresKey: true,
    defaultBaseUrl: 'https://api.deepseek.com',
    defaultTextModel: 'deepseek-chat',
  },
  {
    id: 'custom',
    label: 'Custom (OpenAI-compatible)',
    supports: ['image', 'text'],
    requiresKey: true,
    defaultBaseUrl: '',
    defaultImageModel: '',
    defaultTextModel: '',
  },
  {
    id: 'mock',
    label: 'Mock (no credentials)',
    supports: ['image', 'video', 'text'],
    requiresKey: false,
    defaultBaseUrl: '',
  },
]

export function providerMeta(id: string): ProviderMeta | undefined {
  return PROVIDERS.find((provider) => provider.id === id)
}

export function providerSupports(id: string, type: GenerationType): boolean {
  return Boolean(providerMeta(id)?.supports.includes(type))
}
