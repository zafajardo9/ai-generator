import { providerError, ProviderError } from './errors'
import type { GenerationConnector, GenerationOutput } from './types'

export interface OpenAICompatibleOptions {
  id: string
  label: string
  apiKey: string
  baseUrl: string
  textModel: string
  imageModel?: string
  supportsImage: boolean
}

async function jsonOrThrow(response: Response, action: string): Promise<Record<string, unknown>> {
  if (!response.ok) throw await providerError(response, action)
  return response.json() as Promise<Record<string, unknown>>
}

export function createOpenAICompatibleConnector(options: OpenAICompatibleOptions): GenerationConnector {
  const baseUrl = options.baseUrl.replace(/\/$/, '')

  return {
    id: options.id,
    label: options.label,
    supports: options.supportsImage ? ['image', 'text'] : ['text'],
    async generate({ type, prompt, signal }): Promise<GenerationOutput> {
      if (type === 'text') {
        const data = await jsonOrThrow(
          await fetch(`${baseUrl}/chat/completions`, {
            signal,
            method: 'POST',
            headers: {
              'content-type': 'application/json',
              authorization: `Bearer ${options.apiKey}`,
            },
            body: JSON.stringify({
              model: options.textModel,
              messages: [{ role: 'user', content: prompt }],
            }),
          }),
          'Text generation',
        )
        const choices = data.choices as Array<{ message?: { content?: unknown } }> | undefined
        const text = choices?.[0]?.message?.content
        if (typeof text !== 'string' || !text.trim()) throw new Error('The text connector returned no content.')
        return { mimeType: 'text/plain', text }
      }

      if (type === 'image') {
        if (!options.supportsImage || !options.imageModel) {
          throw new ProviderError('This connection has no image model. Pick an image-capable provider or set an image model.', false)
        }
        const data = await jsonOrThrow(
          await fetch(`${baseUrl}/images/generations`, {
            signal,
            method: 'POST',
            headers: {
              'content-type': 'application/json',
              authorization: `Bearer ${options.apiKey}`,
            },
            body: JSON.stringify({
              model: options.imageModel,
              prompt,
              size: '1024x1024',
              n: 1,
            }),
          }),
          'Image generation',
        )
        const items = data.data as Array<{ b64_json?: unknown; url?: unknown }> | undefined
        const item = items?.[0]
        if (!item) throw new Error('The image connector returned no image.')

        if (typeof item.b64_json === 'string') {
          return {
            mimeType: 'image/png',
            bytes: Uint8Array.from(Buffer.from(item.b64_json, 'base64')),
            filename: 'image.png',
          }
        }

        if (typeof item.url === 'string') {
          const image = await fetch(item.url, { signal })
          if (!image.ok) throw new Error(`Could not download the generated image (${image.status}).`)
          const mimeType = image.headers.get('content-type') ?? 'image/png'
          return {
            mimeType,
            bytes: new Uint8Array(await image.arrayBuffer()),
            filename: `image.${mimeType.split('/')[1] ?? 'png'}`,
          }
        }

        throw new Error('The image connector returned no image data.')
      }

      throw new ProviderError('This connection does not support video.', false)
    },
  }
}
