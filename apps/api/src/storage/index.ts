import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve, sep } from 'node:path'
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

// The API (apps/api) and worker (apps/worker) run from different folders, so
// default to <repo>/.media, found by walking up to pnpm-workspace.yaml.
function workspaceRoot(from = process.cwd()): string {
  for (let dir = resolve(from); ; dir = dirname(dir)) {
    if (existsSync(resolve(dir, 'pnpm-workspace.yaml'))) return dir
    if (dirname(dir) === dir) return resolve(from)
  }
}

/** Where local media lives when R2 is not configured. The API and worker must share it. */
export const localMediaDir = resolve(env.MEDIA_DIR ?? resolve(workspaceRoot(), '.media'))

/** Maps a storage key to a path inside localMediaDir, or undefined if it escapes it. */
export function localMediaPath(key: string): string | undefined {
  const path = resolve(localMediaDir, key)
  return path.startsWith(localMediaDir + sep) ? path : undefined
}

export async function readLocalMedia(key: string) {
  const path = localMediaPath(key)
  if (!path) return undefined
  try {
    const [bytes, meta] = await Promise.all([readFile(path), readFile(`${path}.type`, 'utf8')])
    return { bytes, contentType: meta.trim() || 'application/octet-stream' }
  } catch {
    return undefined
  }
}

// Local development: write media to disk and serve it from GET /api/media/*.
function diskStorage(): MediaStorage {
  return {
    async put(key, bytes, contentType) {
      const path = localMediaPath(key)
      if (!path) throw new Error('Invalid media key.')
      await mkdir(dirname(path), { recursive: true })
      await writeFile(path, bytes)
      await writeFile(`${path}.type`, contentType)
      return `/api/media/${key}`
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
    // Separate production services do not share a disk, so keep the inline
    // fallback there; locally, disk storage handles full-size images and video.
    cached = process.env.NODE_ENV === 'production' ? inlineStorage() : diskStorage()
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
