import type { AppType } from '@forge/api/routes'
import { hc } from 'hono/client'

export function createApiClient(origin: string) {
  return hc<AppType>(origin, { init: { credentials: 'include' } })
}
