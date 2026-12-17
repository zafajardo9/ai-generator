import { AwsClient } from 'aws4fetch'
import { env } from '../env'

export interface MediaStorage {
  put(key: string, bytes: Uint8Array, contentType: string, signal?: AbortSignal): Promise<string>
}

function inlineStorage(): MediaStorage {
  return {
    async put(_key, bytes, contentType) {
      if (bytes.byteLength > 1024 * 1024) {
        throw new Error('Configure R2 for media larger than 1 MiB.')
      }
      return `data:${contentType};base64,${Buffer.from(bytes).toString('base64')}`
    },
  }
}

let cached: MediaStorage | undefined

export function getStorage(): MediaStorage {
  if (cached) return cached

  const accountId = env.R2_ACCOUNT_ID
  const accessKeyId = env.R2_ACCESS_KEY_ID
  const secretAccessKey = env.R2_SECRET_ACCESS_KEY
  const bucket = env.R2_BUCKET

  if (!accountId || !accessKeyId || !secretAccessKey || !bucket) {
    if (accountId || accessKeyId || secretAccessKey || bucket || env.R2_PUBLIC_BASE_URL) {
      throw new Error('Incomplete R2 configuration.')
    }
    cached = inlineStorage()
    return cached
  }

  if (!env.R2_PUBLIC_BASE_URL) throw new Error('R2 requires a public base URL.')
  const client = new AwsClient({ accessKeyId, secretAccessKey, service: 's3', region: 'auto' })
  const baseUrl = env.R2_PUBLIC_BASE_URL.replace(/\/$/, '')

  cached = {
    async put(key, bytes, contentType, signal) {
      const url = `https://${accountId}.r2.cloudflarestorage.com/${bucket}/${key}`
      const response = await client.fetch(url, {
        method: 'PUT',
        signal,
        body: bytes as unknown as BodyInit,
        headers: { 'content-type': contentType },
      })
      if (!response.ok) {
        throw new Error(`Upload to object storage failed (${response.status}).`)
      }
      return `${baseUrl}/${key}`
    },
  }
  return cached
}
