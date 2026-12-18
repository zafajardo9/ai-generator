import { providerError, ProviderError } from './errors'
import type { GenerationConnector, GenerationOutput } from './types'

export interface AnthropicOptions {
  id: string
  label: string
  apiKey: string
  baseUrl: string
  textModel: string
}

export function createAnthropicConnector(options: AnthropicOptions): GenerationConnector {
  const baseUrl = options.baseUrl.replace(/\/$/, '')

  return {
    id: options.id,
    label: options.label,
    supports: ['text'],
    async generate({ type, prompt, signal }): Promise<GenerationOutput> {
      if (type !== 'text') throw new ProviderError('Anthropic connections only generate text.', false)

      const response = await fetch(`${baseUrl}/v1/messages`, {
        method: 'POST',
        signal,
        headers: {
          'content-type': 'application/json',
          'x-api-key': options.apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: options.textModel,
          max_tokens: 16000,
          messages: [{ role: 'user', content: prompt }],
        }),
      })

      if (!response.ok) throw await providerError(response, 'Text generation')

      const data = await response.json() as {
        stop_reason?: string
        stop_details?: { explanation?: string } | null
        content?: Array<{ type?: string; text?: string }>
      }
      if (data.stop_reason === 'refusal') {
        const reason = data.stop_details?.explanation
        throw new ProviderError(`The model declined this prompt.${reason ? ` ${reason}` : ''}`, false)
      }
      const text = (data.content ?? [])
        .filter((block) => block.type === 'text')
        .map((block) => block.text ?? '')
        .join('\n')
        .trim()
      if (!text) throw new Error('The Anthropic connector returned no text.')
      return { mimeType: 'text/plain', text }
    },
  }
}
