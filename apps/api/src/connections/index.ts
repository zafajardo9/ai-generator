import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { auth } from '../auth'
import { PROVIDERS, providerMeta } from '../generations/connectors/providers'
import { createConnection, deleteConnection, listConnections } from './controllers/connections'
import { connectionId, createConnectionInput } from './schema'

export const connections = new Hono()
  .get('/providers', async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)
    return c.json(PROVIDERS)
  })
  .get('/', async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)
    return c.json(await listConnections(session.user.id))
  })
  .post('/', zValidator('json', createConnectionInput), async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    const input = c.req.valid('json')
    const meta = providerMeta(input.provider)
    if (!meta) return c.json({ error: 'Unknown provider.' }, 400)
    if (meta.requiresKey && !input.apiKey) return c.json({ error: 'An API key is required.' }, 400)
    if (input.provider === 'custom' && !input.baseUrl) {
      return c.json({ error: 'A base URL is required for a custom provider.' }, 400)
    }

    return c.json(await createConnection(session.user.id, input), 201)
  })
  .delete('/:id', zValidator('param', connectionId), async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    const deleted = await deleteConnection(session.user.id, c.req.valid('param').id)
    if (!deleted) return c.json({ error: 'Connection not found.' }, 404)
    return c.json({ ok: true })
  })
