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
    async generate({ type, prompt }): Promise<GenerationOutput> {
      if (type !== 'text') throw new Error('The Anthropic connector only supports text.')

      const response = await fetch(`${baseUrl}/v1/messages`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-api-key': options.apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: options.textModel,
          max_tokens: 1024,
          messages: [{ role: 'user', content: prompt }],
        }),
      })

      if (!response.ok) {
        const detail = await response.text().catch(() => '')
        throw new Error(`Text generation failed (${response.status})${detail ? `: ${detail.slice(0, 200)}` : ''}`)
      }

      const data = await response.json() as { content?: Array<{ type?: string; text?: string }> }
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
