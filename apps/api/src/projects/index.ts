import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { auth } from '../auth'
import { createProject, getProject, listProjects } from './controllers/projects'
import { createProjectInput, projectId } from './schema'

export const projects = new Hono()
  .get('/', async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    return c.json(await listProjects(session.user.id))
  })
  .post('/', zValidator('json', createProjectInput), async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    const { name } = c.req.valid('json')
    return c.json(await createProject(session.user.id, name), 201)
  })
  .get('/:id', zValidator('param', projectId), async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers })
    if (!session) return c.json({ error: 'Sign in to continue.' }, 401)

    const result = await getProject(session.user.id, c.req.valid('param').id)
    if (!result) return c.json({ error: 'Project not found.' }, 404)

    return c.json(result)
  })
