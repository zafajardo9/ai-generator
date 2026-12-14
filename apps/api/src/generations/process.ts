import { eq, sql } from 'drizzle-orm'
import { db } from '../db'
import { generation } from '../db/schema'
import { getStorage } from '../storage'
import { resolveConnector, type GenerationType } from './connectors'

type GenerationRow = typeof generation.$inferSelect

function mimeExtension(mimeType: string) {
  if (mimeType === 'image/svg+xml') return 'svg'
  if (mimeType === 'image/jpeg') return 'jpg'
  if (mimeType === 'image/webp') return 'webp'
  if (mimeType === 'video/webm') return 'webm'
  if (mimeType === 'video/quicktime') return 'mov'
  if (mimeType.startsWith('image/')) return 'png'
  if (mimeType.startsWith('video/')) return 'mp4'
  return 'bin'
}

export async function claimQueuedGenerations(limit = 5): Promise<GenerationRow[]> {
  const result = await db.execute(sql`
    WITH claimed AS (
      SELECT id FROM generation
      WHERE status = 'queued'
      ORDER BY created_at
      FOR UPDATE SKIP LOCKED
      LIMIT ${limit}
    )
    UPDATE generation AS g
    SET status = 'running', updated_at = now()
    FROM claimed
    WHERE g.id = claimed.id
    RETURNING g.*
  `)
  const rows = (result as unknown as { rows?: GenerationRow[] }).rows
  return rows ?? []
}

export async function processGeneration(row: GenerationRow): Promise<void> {
  try {
    const connector = await resolveConnector(row.ownerId, row.connector)

    const output = await connector.generate({
      type: row.type as GenerationType,
      prompt: row.prompt,
    })

    if (row.type === 'text') {
      if (typeof output.text !== 'string') throw new Error('The connector returned no text.')
      await db.update(generation).set({
        status: 'succeeded',
        resultText: output.text,
        resultUrl: null,
        mimeType: output.mimeType,
        error: null,
        updatedAt: new Date(),
      }).where(eq(generation.id, row.id))
      return
    }

    if (!output.bytes) throw new Error('The connector returned no media.')
    const extension = output.filename?.split('.').pop() || mimeExtension(output.mimeType)
    const key = `${row.ownerId}/${row.id}.${extension}`
    const url = await getStorage().put(key, output.bytes, output.mimeType)

    await db.update(generation).set({
      status: 'succeeded',
      resultUrl: url,
      resultText: null,
      mimeType: output.mimeType,
      error: null,
      updatedAt: new Date(),
    }).where(eq(generation.id, row.id))
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Generation failed.'
    await db.update(generation).set({
      status: 'failed',
      error: message,
      updatedAt: new Date(),
    }).where(eq(generation.id, row.id))
  }
}

export async function runWorkerOnce(limit = 5): Promise<number> {
  const rows = await claimQueuedGenerations(limit)
  for (const row of rows) {
    await processGeneration(row)
  }
  return rows.length
}
