import { defineConfig } from '@playwright/test'

const database = new URL(process.env.TEST_DATABASE_URL ?? 'postgres://localhost/forge_test')
if (!['localhost', '127.0.0.1'].includes(database.hostname) || database.pathname !== '/forge_test' || database.search) {
  throw new Error('Use a dedicated local forge_test database.')
}
const baseURL = 'http://127.0.0.1:4173'
const api = 'http://127.0.0.1:18787'
const env = {
  DATABASE_URL: database.href,
  BETTER_AUTH_URL: api,
  BETTER_AUTH_SECRET: 'local-playwright-only-' + crypto.randomUUID(),
  WEB_ORIGIN: baseURL,
  PORT: '18787',
  WORKER_FAILURE_WEBHOOK: '',
  WORKER_POLL_MS: '250',
  R2_ACCOUNT_ID: 'test', R2_ACCESS_KEY_ID: 'test', R2_SECRET_ACCESS_KEY: 'test',
  R2_BUCKET: 'test', R2_PUBLIC_BASE_URL: baseURL + '/api/test-media',
  REPLICATE_API_TOKEN: 'test', REPLICATE_VIDEO_VERSION: 'test',
}

export default defineConfig({
  testDir: './e2e',
  use: { baseURL },
  webServer: [
    { command: 'pnpm db:migrate && pnpm --filter @forge/api exec tsx test/stack.ts', env, url: api + '/api/health' },
    { command: 'pnpm --filter @forge/web exec vite --host 127.0.0.1 --port 4173 --strictPort',
      env: { API_PROXY_TARGET: api, VITE_API_ORIGIN: '' }, url: baseURL },
  ],
})
