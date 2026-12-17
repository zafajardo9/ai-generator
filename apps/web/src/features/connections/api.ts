import { createApiClient } from '@forge/api-client'
import { apiOrigin } from '../../lib/auth'
import type { Connection, ProviderId, ProviderInfo } from './types'

const api = createApiClient(apiOrigin)

export async function listProviders(): Promise<ProviderInfo[]> {
  const response = await api.api.connections.providers.$get()
  if (!response.ok) throw new Error('Could not load providers.')
  return (await response.json()) as unknown as ProviderInfo[]
}

export async function listConnections(): Promise<Connection[]> {
  const response = await api.api.connections.$get()
  if (!response.ok) throw new Error('Could not load connections.')
  return (await response.json()) as unknown as Connection[]
}

export interface CreateConnectionInput {
  provider: ProviderId
  label?: string
  apiKey?: string
  baseUrl?: string
  imageModel?: string
  textModel?: string
}

export async function saveConnection(input: CreateConnectionInput, id?: string): Promise<Connection> {
  const response = id
    ? await api.api.connections[':id'].$put({ param: { id }, json: input })
    : await api.api.connections.$post({ json: input })
  if (!response.ok) throw new Error('Could not save the connection.')
  return (await response.json()) as unknown as Connection
}

export async function deleteConnection(id: string): Promise<void> {
  const response = await api.api.connections[':id'].$delete({ param: { id } })
  if (!response.ok) throw new Error('Could not delete the connection.')
}
