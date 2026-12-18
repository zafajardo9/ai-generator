import { and, eq, sql } from 'drizzle-orm'
import { jobEvent } from './events'
import { db } from '../db'
import { generation } from '../db/schema'
import { getStorage } from '../storage'
import { resolveConnector, type GenerationType } from './connectors'
import { ProviderError } from './connectors/errors'

type GenerationRow = typeof generation.$inferSelect
const maxAttempts = 3
const stale = sql`status = 'running' AND updated_at < now() - interval '20 minutes'`

export async function claimQueuedGenerations(limit = 5) {
  const expired = await db.update(generation).set({
    status: 'failed', claimId: null, updatedAt: sql`now()`,
    error: 'Worker stopped during the final attempt. Please retry.',
  }).where(and(stale, sql`attempts >= ${maxAttempts}`)).returning({ id: generation.id, attempts: generation.attempts })
  await Promise.all(expired.map(job => jobEvent('failed', job)))

  // Lock and claim in a single statement. Drizzle maps owner_id and claim_id.
  const rows = await db.update(generation).set({
    status: 'running',
    attempts: sql`attempts + 1`,
    updatedAt: sql`now()`,
    claimId: sql`gen_random_uuid()`,
    nextAttemptAt: null,
    error: null,
  }).where(sql`id IN (
    SELECT id FROM generation
    WHERE attempts < ${maxAttempts}
      AND ((status = 'queued' AND (next_attempt_at IS NULL OR next_attempt_at <= now()))
        OR (${stale}))
    ORDER BY created_at, id
    LIMIT ${limit}
    FOR UPDATE SKIP LOCKED
  )`).returning()
  for (const row of rows) await jobEvent('claimed', row)
  return rows
}

async function generate(row: GenerationRow, signal: AbortSignal) {
  const connector = await resolveConnector(row.ownerId, row.connector)
  const output = await connector.generate({ type: row.type as GenerationType, prompt: row.prompt, signal })
  const { mimeType } = output
  if (row.type === 'text') {
    if (typeof output.text !== 'string') throw new Error('The connector returned no text.')
    return { resultText: output.text, resultUrl: null, mimeType }
  }
  if (!output.bytes) throw new Error('The connector returned no media.')
  const extension = output.filename?.split('.').pop() || mimeType.split('/')[1]?.split('+')[0] || 'bin'
  // A delayed worker cannot overwrite a newer attempt's object.
  const key = `generations/${row.ownerId}/${row.id}/${row.claimId}.${extension}`
  const resultUrl = await getStorage().put(key, output.bytes, mimeType, signal)
  return { resultUrl, resultText: null, mimeType }
}

export async function processGeneration(row: GenerationRow): Promise<void> {
  if (!row.claimId) throw new Error('Missing generation claim.')
  // Consume the dispatch token once, before any provider work. A stale or
  // duplicate dispatch cannot spend a second provider request.
  const token = crypto.randomUUID()
  const active = (id: string) => and(eq(generation.id, row.id), eq(generation.claimId, id),
    eq(generation.status, 'running'))
  const [current] = await db.update(generation).set({ claimId: token, updatedAt: sql`now()` })
    .where(active(row.claimId)).returning()
  if (!current) return
  const ownsClaim = active(token)
  const release = { claimId: null, updatedAt: sql`now()` }
  try {
    const result = await generate(current, AbortSignal.timeout(15 * 60_000))
    const success = await db.update(generation).set({
      ...release, ...result, status: 'succeeded', error: null,
    }).where(ownsClaim)
    if (success.rowCount) await jobEvent('succeeded', row)
  } catch (error) {
    // A bad key or unknown model fails the same way every time: stop at once.
    const permanent = error instanceof ProviderError && !error.retryable
    const retry = !permanent && current.attempts < maxAttempts
    const failure = await db.update(generation).set({
      ...release,
      status: retry ? 'queued' : 'failed',
      nextAttemptAt: retry ? sql`now() + ${2 ** (current.attempts - 1)} * interval '1 second'` : null,
      error: retry ? null : error instanceof Error ? error.message : 'Generation failed.',
    }).where(ownsClaim)
    if (failure.rowCount) await jobEvent(retry ? 'retry_scheduled' : 'failed', row)
  }
}

export async function runWorkerOnce(limit = 5): Promise<number> {
  const rows = await claimQueuedGenerations(limit)
  const results = await Promise.allSettled(rows.map(processGeneration))
  const failure = results.find(result => result.status === 'rejected')
  if (failure) throw failure.reason
  return rows.length
}
