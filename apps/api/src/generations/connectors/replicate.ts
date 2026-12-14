import { env } from '../../env'
import type { GenerationConnector, GenerationOutput } from './types'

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
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(`Replicate request failed (${response.status})${detail ? `: ${detail.slice(0, 200)}` : ''}`)
  }
  return response.json() as Promise<Prediction>
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const replicateVideoConnector: GenerationConnector = {
  id: 'replicate',
  label: 'Replicate video',
  supports: ['video'],
  async generate({ type, prompt }): Promise<GenerationOutput> {
    if (type !== 'video') throw new Error('The Replicate connector only supports video.')

    let prediction = await replicate('predictions', {
      method: 'POST',
      body: JSON.stringify({ version: env.REPLICATE_VIDEO_VERSION, input: { prompt } }),
    })

    const deadline = Date.now() + 10 * 60 * 1000
    while (prediction.status === 'starting' || prediction.status === 'processing') {
      if (Date.now() > deadline) throw new Error('The video connector timed out.')
      await sleep(2000)
      prediction = await replicate(`predictions/${prediction.id}`)
    }

    if (prediction.status !== 'succeeded') {
      throw new Error(prediction.error || `Video generation ended with status ${prediction.status}.`)
    }

    const url = Array.isArray(prediction.output) ? prediction.output[0] : prediction.output
    if (typeof url !== 'string') throw new Error('The video connector returned no output.')

    const media = await fetch(url)
    if (!media.ok) throw new Error(`Could not download the generated video (${media.status}).`)
    return {
      mimeType: media.headers.get('content-type') ?? 'video/mp4',
      bytes: new Uint8Array(await media.arrayBuffer()),
      filename: 'video.mp4',
    }
  },
}
