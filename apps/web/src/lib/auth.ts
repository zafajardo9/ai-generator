import { createAuthClient } from 'better-auth/react'

export const apiOrigin = import.meta.env.VITE_API_ORIGIN || window.location.origin
export const auth = createAuthClient({ baseURL: apiOrigin })
