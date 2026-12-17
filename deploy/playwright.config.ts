import { defineConfig } from '@playwright/test'
import { createRailwayContext, project } from 'railway/iac'
import forge from '../.railway/railway'

const database = new URL(process.env.TEST_DATABASE_URL ?? 'postgres://localhost/forge_test')
if (!['localhost', '127.0.0.1'].includes(database.hostname) || database.pathname !== '/forge_test' || database.search) {
  throw new Error('Use a dedicated local forge_test database.')
}

const api = 'http://127.0.0.1:18787'
const web = 'http://127.0.0.1:4173'
const site = 'http://127.0.0.1:4174'
const backend = {
  DATABASE_URL: database.href,
  WEB_ORIGIN: web, BETTER_AUTH_URL: api, BETTER_AUTH_SECRET: crypto.randomUUID(),
  WORKER_FAILURE_WEBHOOK: '', REPLICATE_API_TOKEN: '', REPLICATE_VIDEO_VERSION: '',
  R2_ACCOUNT_ID: '', R2_ACCESS_KEY_ID: '', R2_SECRET_ACCESS_KEY: '', R2_BUCKET: '', R2_PUBLIC_BASE_URL: '',
}

// Exercise the same build, migration, health check and start commands as Railway.
const graph = await forge(createRailwayContext(), project)
function service(name: string) {
  const node = graph.resources?.flat().find(resource => resource.name === name)
  if (!node || node.type !== 'service' || !node.build?.buildCommand || !node.deploy?.startCommand) {
    throw new Error('Missing Railway commands for ' + name)
  }
  return {
    cwd: '..',
    command: [node.build.buildCommand, ...(node.deploy.preDeployCommand ?? []), node.deploy.startCommand].join(' && '),
    timeout: 120000,
  }
}

export default defineConfig({
  testMatch: 'railway.spec.ts',
  use: { baseURL: site },
  webServer: [
    { ...service('api'), env: { ...backend, PORT: '18787' }, url: api + '/api/health' },
    { ...service('worker'), env: backend, stdout: 'pipe', wait: { stdout: /generation worker started/ } },
    { ...service('web'), env: { VITE_API_ORIGIN: api, PORT: '4173' }, url: web + '/auth/sign-in' },
    { ...service('site'), env: { NEXT_PUBLIC_WEB_ORIGIN: web, PORT: '4174' }, url: site },
  ],
})
