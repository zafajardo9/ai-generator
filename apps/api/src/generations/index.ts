import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { auth } from '../auth'
import { getConnection, listConnections } from '../connections/controllers/connections'
import { getProject } from '../projects/controllers/projects'
import { replicateConfigured, replicateVideoConnector } from './connectors/replicate'
import { providerMeta } from './connectors/providers'
import { createGeneration, getGeneration, listGenerations, retryGeneration } from './controllers/generations'
import { createGenerationInput, generationId } from './schema'

const mockConnector = {
  id: 'mock',
  label: 'Mock (no credentials)',
  supports: ['image', 'video', 'text'],
  configured: true,
}

export const generations = new Hono()
  .get('/connectors', async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    const connections = await listConnections(session.user.id)
    const items = connections
      .map((connection) => {
        const meta = providerMeta(connection.provider)
        if (!meta) return null
        return {
          id: connection.id,
          label: connection.label,
          supports: meta.supports,
          configured: true,
        }
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)

    const { id, label, supports } = replicateVideoConnector
    return c.json([...items, mockConnector, ...(replicateConfigured ? [{ id, label, supports, configured: true }] : [])])
  })
  .get('/', async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)
    return c.json(await listGenerations(session.user.id))
  })
  .post('/', zValidator('json', createGenerationInput), async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    const input = c.req.valid('json')
    if (input.connector === 'replicate') {
      if (!replicateConfigured) return c.json({ error: 'Replicate is unavailable.' }, 400)
      if (input.type !== 'video') return c.json({ error: 'Replicate requires video.' }, 409)
    } else if (input.connector !== 'mock') {
      const connection = await getConnection(session.user.id, input.connector)
      if (!connection) return c.json({ error: 'That connector is not available.' }, 400)
      const meta = providerMeta(connection.provider)
      if (!meta || !meta.supports.includes(input.type)) {
        return c.json({ error: 'That connector does not support this output type.' }, 409)
      }
    }

    if (input.projectId && !(await getProject(session.user.id, input.projectId))) {
      return c.json({ error: 'Project not found.' }, 404)
    }

    const created = await createGeneration(session.user.id, input)
    if (!created) return c.json({ error: 'Five generations are already active.' }, 429)
    return c.json(created, 201)
  })
  .get('/:id', zValidator('param', generationId), async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    const result = await getGeneration(session.user.id, c.req.valid('param').id)
    if (!result) return c.json({ error: 'Generation not found.' }, 404)
    return c.json(result)
  })
  .post('/:id/retry', zValidator('param', generationId), async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    const id = c.req.valid('param').id
    const existing = await getGeneration(session.user.id, id)
    if (!existing) return c.json({ error: 'Generation not found.' }, 404)
    if (existing.status !== 'failed') return c.json({ error: 'Only failed generations can be retried.' }, 409)

    const retried = await retryGeneration(session.user.id, id)
    if (retried === null) return c.json({ error: 'Five generations are already active.' }, 429)
    if (!retried) return c.json({ error: 'Could not retry this generation.' }, 409)
    return c.json(retried)
  })
