import { defineRailway, github, postgres, project, service } from 'railway/iac'

export default defineRailway(({ shared }) => {
  const source = github('zafajardo9/ai-generator', { branch: 'main' })
  const db = postgres('postgres')
  const backend = {
    DATABASE_URL: db.env.DATABASE_URL,
    BETTER_AUTH_URL: shared.API_ORIGIN,
    BETTER_AUTH_SECRET: shared.BETTER_AUTH_SECRET,
    CREDENTIALS_KEY: shared.CREDENTIALS_KEY,
    REPLICATE_API_TOKEN: shared.REPLICATE_API_TOKEN,
    REPLICATE_VIDEO_VERSION: shared.REPLICATE_VIDEO_VERSION,
    R2_ACCOUNT_ID: shared.R2_ACCOUNT_ID,
    R2_ACCESS_KEY_ID: shared.R2_ACCESS_KEY_ID,
    R2_SECRET_ACCESS_KEY: shared.R2_SECRET_ACCESS_KEY,
    R2_BUCKET: shared.R2_BUCKET,
    R2_PUBLIC_BASE_URL: shared.R2_PUBLIC_BASE_URL,
  }

  const api = service('api', {
    source,
    build: 'pnpm --filter @forge/api build',
    preDeploy: 'pnpm db:migrate',
    start: 'pnpm --filter @forge/api start',
    healthcheck: '/api/health',
    env: { ...backend, WEB_ORIGIN: shared.WEB_ORIGIN },
  })
  const worker = service('worker', {
    source,
    build: 'pnpm --filter @forge/worker build',
    start: 'pnpm --filter @forge/worker start',
    env: backend,
  })
  const cleanup = service('cleanup', {
    source,
    build: 'pnpm --filter @forge/api build',
    deploy: {
      startCommand: 'pnpm --filter @forge/api cleanup',
      cronSchedule: '0 3 * * *',
      restartPolicyType: 'NEVER',
    },
    env: {
      DATABASE_URL: backend.DATABASE_URL,
      BETTER_AUTH_URL: backend.BETTER_AUTH_URL,
      BETTER_AUTH_SECRET: backend.BETTER_AUTH_SECRET,
    },
  })
  const site = service('site', {
    source,
    build: 'pnpm --filter @forge/site build',
    start: 'pnpm exec serve --no-clipboard apps/site/out',
    healthcheck: '/',
    env: { NEXT_PUBLIC_WEB_ORIGIN: shared.WEB_ORIGIN },
  })
  const web = service('web', {
    source,
    build: 'pnpm --filter @forge/web build',
    start: 'pnpm exec serve --no-clipboard --single apps/web/dist',
    healthcheck: '/auth/sign-in',
    env: { VITE_API_ORIGIN: shared.API_ORIGIN },
  })
  return project('Forge', { resources: [db, api, worker, site, web, cleanup] })
})
