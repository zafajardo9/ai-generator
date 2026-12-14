import { and, desc, eq } from 'drizzle-orm'
import { db } from '../../db'
import { generation } from '../../db/schema'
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

export async function createGeneration(ownerId: string, input: CreateGenerationInput) {
  const [created] = await db.insert(generation).values({
    ownerId,
    type: input.type,
    connector: input.connector,
    prompt: input.prompt,
    projectId: input.projectId ?? null,
  }).returning(publicFields)
  return created
}

export async function retryGeneration(ownerId: string, id: string) {
  const [row] = await db.update(generation).set({
    status: 'queued',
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
}
