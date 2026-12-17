import { and, count, desc, eq, inArray } from 'drizzle-orm'
import { db } from '../../db'
import { generation, user } from '../../db/schema'
import type { CreateGenerationInput } from '../schema'

const publicFields = {
  id: generation.id,
  projectId: generation.projectId,
  type: generation.type,
  connector: generation.connector,
  prompt: generation.prompt,
  status: generation.status,
  error: generation.error,
  resultUrl: generation.resultUrl,
  resultText: generation.resultText,
  mimeType: generation.mimeType,
  createdAt: generation.createdAt,
  updatedAt: generation.updatedAt,
}

export function listGenerations(ownerId: string) {
  return db.select(publicFields).from(generation)
    .where(eq(generation.ownerId, ownerId))
    .orderBy(desc(generation.createdAt), desc(generation.id))
}

export async function getGeneration(ownerId: string, id: string) {
  const [row] = await db.select(publicFields).from(generation)
    .where(and(eq(generation.ownerId, ownerId), eq(generation.id, id)))
    .limit(1)
  return row
}

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0]

async function hasCapacity(tx: Transaction, ownerId: string) {
  // Serialize creates and retries for this account across API replicas.
  await tx.select({ id: user.id }).from(user).where(eq(user.id, ownerId)).for('no key update')
  const [active] = await tx.select({ total: count() }).from(generation).where(and(
    eq(generation.ownerId, ownerId), inArray(generation.status, ['queued', 'running']),
  ))
  return active.total < 5
}

export async function createGeneration(ownerId: string, input: CreateGenerationInput) {
  return db.transaction(async tx => {
    if (!await hasCapacity(tx, ownerId)) return null
    const [created] = await tx.insert(generation).values({
      ownerId,
      type: input.type,
      connector: input.connector,
      prompt: input.prompt,
      projectId: input.projectId ?? null,
    }).returning(publicFields)
    return created
  })
}

export async function retryGeneration(ownerId: string, id: string) {
  return db.transaction(async tx => {
    if (!await hasCapacity(tx, ownerId)) return null
    const [row] = await tx.update(generation).set({
      status: 'queued',
      claimId: null,
      nextAttemptAt: null,
      attempts: 0,
      error: null,
      resultUrl: null,
      resultText: null,
      mimeType: null,
      updatedAt: new Date(),
    }).where(and(
      eq(generation.ownerId, ownerId),
      eq(generation.id, id),
      eq(generation.status, 'failed'),
    )).returning(publicFields)
    return row
  })
}
