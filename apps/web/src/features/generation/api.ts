import { createApiClient } from '@forge/api-client'
import { apiOrigin } from '../../lib/auth'
import type { ConnectorInfo, Generation, GenerationType } from './types'

const api = createApiClient(apiOrigin)

export async function listConnectors(): Promise<ConnectorInfo[]> {
  const response = await api.api.generations.connectors.$get()
  if (!response.ok) throw new Error('Could not load connectors.')
  return (await response.json()) as unknown as ConnectorInfo[]
}

export async function listGenerations(): Promise<Generation[]> {
  const response = await api.api.generations.$get()
  if (!response.ok) throw new Error('Could not load generations.')
  return (await response.json()) as unknown as Generation[]
}

export async function createGeneration(input: {
  type: GenerationType
  connector: string
  prompt: string
}): Promise<Generation> {
  const response = await api.api.generations.$post({ json: input })
  if (response.status === 429) throw new Error('Five generations are active. Wait for one to finish.')
  if (!response.ok) throw new Error('Could not start the generation.')
  return (await response.json()) as unknown as Generation
}

export async function retryGeneration(id: string): Promise<Generation> {
  const response = await api.api.generations[':id'].retry.$post({ param: { id } })
  if (response.status === 429) throw new Error('Five generations are active. Wait for one to finish.')
  if (!response.ok) throw new Error('Could not retry the generation.')
  return (await response.json()) as unknown as Generation
}
