import { and, desc, eq, isNull } from 'drizzle-orm'
import { db } from '../../db'
import { providerConnection } from '../../db/schema'
import { encryptSecret } from '../../lib/crypto'
import { providerMeta } from '../../generations/connectors/providers'
import type { CreateConnectionInput } from '../schema'

const publicFields = {
  id: providerConnection.id,
  provider: providerConnection.provider,
  label: providerConnection.label,
  baseUrl: providerConnection.baseUrl,
  imageModel: providerConnection.imageModel,
  textModel: providerConnection.textModel,
  createdAt: providerConnection.createdAt,
  updatedAt: providerConnection.updatedAt,
}

export async function listConnections(ownerId: string) {
  const rows = await db.select({ ...publicFields, apiKey: providerConnection.apiKey })
    .from(providerConnection)
    .where(eq(providerConnection.ownerId, ownerId))
    .orderBy(desc(providerConnection.createdAt))

  return rows.map(({ apiKey, ...rest }) => ({ ...rest, hasKey: Boolean(apiKey) }))
}

export async function getConnection(ownerId: string, id: string) {
  const [row] = await db.select().from(providerConnection)
    .where(and(eq(providerConnection.ownerId, ownerId), eq(providerConnection.id, id)))
    .limit(1)
  return row
}

export async function createConnection(ownerId: string, input: CreateConnectionInput) {
  const meta = providerMeta(input.provider)
  if (!meta) throw new Error('Unknown provider.')

  const apiKey = input.apiKey ? encryptSecret(input.apiKey) : null
  const [created] = await db.insert(providerConnection).values({
    ownerId,
    provider: input.provider,
    label: input.label?.trim() || meta.label,
    baseUrl: input.baseUrl ?? null,
    apiKey,
    imageModel: input.imageModel ?? null,
    textModel: input.textModel ?? null,
  }).returning(publicFields)

  return { ...created, hasKey: Boolean(apiKey) }
}

export async function updateConnection(ownerId: string, id: string, input: CreateConnectionInput) {
  const meta = providerMeta(input.provider)
  if (!meta) throw new Error('Unknown provider.')
  // A stored key can only be reused with its original endpoint.
  const sameEndpoint = input.baseUrl
    ? eq(providerConnection.baseUrl, input.baseUrl)
    : isNull(providerConnection.baseUrl)
  const [updated] = await db.update(providerConnection).set({
    label: input.label || meta.label,
    apiKey: input.apiKey ? encryptSecret(input.apiKey) : undefined,
    baseUrl: input.baseUrl ?? null,
    imageModel: input.imageModel ?? null,
    textModel: input.textModel ?? null,
    updatedAt: new Date(),
  }).where(and(
    eq(providerConnection.id, id),
    eq(providerConnection.ownerId, ownerId),
    eq(providerConnection.provider, input.provider),
    meta.requiresKey && !input.apiKey ? sameEndpoint : undefined,
  )).returning(publicFields)
  return updated && { ...updated, hasKey: meta.requiresKey }
}

export async function deleteConnection(ownerId: string, id: string) {
  const [deleted] = await db.delete(providerConnection)
    .where(and(eq(providerConnection.ownerId, ownerId), eq(providerConnection.id, id)))
    .returning({ id: providerConnection.id })
  return deleted
}
