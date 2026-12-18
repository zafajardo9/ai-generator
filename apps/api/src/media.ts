import { Hono } from 'hono'
import { auth } from './auth'
import { readLocalMedia } from './storage'

// Serves media saved by local disk storage. Keys are generations/<ownerId>/...,
// so only the owner can read their files.
export const media = new Hono()
  .get('/*', async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    const key = decodeURIComponent(c.req.path.replace(/^\/api\/media\//, ''))
    const [scope, ownerId] = key.split('/')
    if (scope !== 'generations' || ownerId !== session.user.id || key.endsWith('.type')) return c.notFound()

    const file = await readLocalMedia(key)
    if (!file) return c.notFound()
    return c.body(new Uint8Array(file.bytes), 200, {
      'content-type': file.contentType,
      'cache-control': 'private, max-age=3600',
      'x-content-type-options': 'nosniff',
    })
  })
