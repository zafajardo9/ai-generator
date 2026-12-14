import { createApiClient } from '@forge/api-client'
import { apiOrigin } from '../../lib/auth'

const api = createApiClient(apiOrigin)

export async function listProjects() {
  const response = await api.api.projects.$get()
  if (!response.ok) throw new Error('Could not load projects.')
  return response.json()
}

export async function createProject(name: string) {
  const response = await api.api.projects.$post({ json: { name } })
  if (!response.ok) throw new Error('Could not create the project.')
  return response.json()
}
