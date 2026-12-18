import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { auth } from './auth'
import { connections } from './connections'
import { env } from './env'
import { generations } from './generations'
import { media } from './media'
import { projects } from './projects'

export const app = new Hono()
const webOrigin = env.WEB_ORIGIN

if (webOrigin) {
  app.use('/api/*', cors({
    origin: new URL(webOrigin).origin,
    allowHeaders: ['Content-Type'],
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  }))
}

const routes = app
  .get('/api/health', (c) => c.json({ status: 'ok' }))
  .on(['GET', 'POST'], '/api/auth/*', (c) => auth.handler(c.req.raw))
  .route('/api/projects', projects)
  .route('/api/connections', connections)
  .route('/api/generations', generations)
  .route('/api/media', media)

export type AppType = typeof routes
