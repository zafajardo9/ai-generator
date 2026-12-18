import { and, eq } from 'drizzle-orm'
import { db } from '../../db'
import { providerConnection } from '../../db/schema'
import { decryptSecret } from '../../lib/crypto'
import { createAnthropicConnector } from './anthropic'
import { ProviderError } from './errors'
import { replicateVideoConnector } from './replicate'
import { mockConnector } from './mock'
import { createOpenAICompatibleConnector } from './openai-compatible'
import { providerMeta } from './providers'
import type { GenerationConnector } from './types'

export async function resolveConnector(ownerId: string, connectionId: string): Promise<GenerationConnector> {
  if (connectionId === 'mock') return mockConnector
  if (connectionId === 'replicate') return replicateVideoConnector

  const [connection] = await db.select().from(providerConnection)
    .where(and(eq(providerConnection.id, connectionId), eq(providerConnection.ownerId, ownerId)))
    .limit(1)

  if (!connection) throw new ProviderError('Connector not found.', false)
  if (connection.provider === 'mock') return mockConnector

  const meta = providerMeta(connection.provider)
  if (!meta) throw new ProviderError('Unknown provider.', false)

  const apiKey = connection.apiKey ? decryptSecret(connection.apiKey) : ''
  if (!apiKey) throw new ProviderError('This connector has no API key.', false)

  const baseUrl = (connection.baseUrl || meta.defaultBaseUrl).replace(/\/$/, '')
  const textModel = connection.textModel || meta.defaultTextModel || ''
  const imageModel = connection.imageModel || meta.defaultImageModel || ''

  if (connection.provider === 'anthropic') {
    return createAnthropicConnector({
      id: connection.id,
      label: connection.label,
      apiKey,
      baseUrl,
      textModel,
    })
  }

  return createOpenAICompatibleConnector({
    id: connection.id,
    label: connection.label,
    apiKey,
    baseUrl,
    textModel,
    imageModel,
    supportsImage: meta.supports.includes('image'),
  })
}
