import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { auth } from '../auth'
import { PROVIDERS, providerMeta } from '../generations/connectors/providers'
import { createConnection, deleteConnection, getConnection, listConnections, updateConnection } from './controllers/connections'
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
  .put('/:id', zValidator('param', connectionId), zValidator('json', createConnectionInput), async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)
    const id = c.req.valid('param').id
    const input = c.req.valid('json')
    const current = await getConnection(session.user.id, id)
    if (!current) return c.json({ error: 'Connection not found.' }, 404)
    if (input.provider !== current.provider) return c.json({ error: 'Provider cannot change.' }, 400)
    if (input.provider === 'custom' && !input.baseUrl) {
      return c.json({ error: 'A base URL is required for a custom provider.' }, 400)
    }
    if (providerMeta(input.provider)?.requiresKey && !input.apiKey &&
        (!current.apiKey || current.baseUrl !== (input.baseUrl ?? null))) {
      return c.json({ error: 'Enter a new key when changing the endpoint.' }, 400)
    }
    const updated = await updateConnection(session.user.id, id, input)
    if (!updated) return c.json({ error: 'Connection changed. Reload and try again.' }, 409)
    return c.json(updated)
  })
  .delete('/:id', zValidator('param', connectionId), async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    const deleted = await deleteConnection(session.user.id, c.req.valid('param').id)
    if (!deleted) return c.json({ error: 'Connection not found.' }, 404)
    return c.json({ ok: true })
  })
