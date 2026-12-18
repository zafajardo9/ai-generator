import { env } from '../../env'
import { providerError, ProviderError } from './errors'
import type { GenerationConnector, GenerationOutput } from './types'

export const replicateConfigured = Boolean(env.REPLICATE_API_TOKEN && env.REPLICATE_VIDEO_VERSION)

interface Prediction {
  id: string
  status: string
  output?: string | string[] | null
  error?: string | null
}

async function replicate(path: string, init?: RequestInit): Promise<Prediction> {
  const response = await fetch(`https://api.replicate.com/v1/${path}`, {
    ...init,
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${env.REPLICATE_API_TOKEN}`,
      ...(init?.headers ?? {}),
    },
  })
  if (!response.ok) throw await providerError(response, 'Replicate request')
  return response.json() as Promise<Prediction>
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const replicateVideoConnector: GenerationConnector = {
  id: 'replicate',
  label: 'Replicate video',
  supports: ['video'],
  async generate({ type, prompt, signal }): Promise<GenerationOutput> {
    if (!replicateConfigured) throw new ProviderError('Replicate video is not configured.', false)
    if (type !== 'video') throw new Error('The Replicate connector only supports video.')

    let prediction = await replicate('predictions', {
      method: 'POST',
      signal,
      body: JSON.stringify({ version: env.REPLICATE_VIDEO_VERSION, input: { prompt } }),
    })

    const deadline = Date.now() + 10 * 60 * 1000
    while (prediction.status === 'starting' || prediction.status === 'processing') {
      if (Date.now() > deadline) throw new Error('The video connector timed out.')
      await sleep(2000)
      prediction = await replicate(`predictions/${prediction.id}`, { signal })
    }

    if (prediction.status !== 'succeeded') {
      throw new Error(prediction.error || `Video generation ended with status ${prediction.status}.`)
    }

    const url = Array.isArray(prediction.output) ? prediction.output[0] : prediction.output
    if (typeof url !== 'string') throw new Error('The video connector returned no output.')

    const media = await fetch(url, { signal })
    if (!media.ok) throw new Error(`Could not download the generated video (${media.status}).`)
    const mimeType = media.headers.get('content-type')?.match(/^video\/[\w.-]+/)?.[0] ?? 'video/mp4'
    return {
      mimeType,
      bytes: new Uint8Array(await media.arrayBuffer()),
      filename: mimeType === 'video/webm' ? 'video.webm' : 'video.mp4',
    }
  },
}
