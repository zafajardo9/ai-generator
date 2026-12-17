import assert from 'node:assert/strict'
import test from 'node:test'
import { eq, sql } from 'drizzle-orm'
import { mockConnector } from '../src/generations/connectors/mock'
import { app } from '../src/app'
import { pruneGenerations } from '../src/generations/retention'
import { auth } from '../src/auth'
import { env } from '../src/env'
import { db } from '../src/db'
import { generation, user } from '../src/db/schema'
import { claimQueuedGenerations, processGeneration } from '../src/generations/process'
import { createGeneration, getGeneration, retryGeneration } from '../src/generations/controllers/generations'

const database = new URL(process.env.TEST_DATABASE_URL!)
assert.equal(database.href, new URL(process.env.DATABASE_URL!).href)
assert.equal(database.pathname, '/forge_test')
assert.equal(database.search, '')
assert.ok(['127.0.0.1', 'localhost'].includes(database.hostname))

test('concurrent claims, stale recovery, backoff, exhaustion and manual reset', async t => {
  env.WORKER_FAILURE_WEBHOOK = 'https://alerts.example/secret'
  const alerts: string[] = []
  t.mock.method(globalThis, 'fetch', async (_url: string, init: RequestInit) => {
    alerts.push(String(init.body))
    return new Response()
  })
  const owner = crypto.randomUUID()
  await db.insert(user).values({ id: owner, name: 'QA', email: owner + '@example.com' })
  t.after(async () => {
    await db.delete(user).where(eq(user.id, owner))
    await db.$client.end()
  })
  const input = { type: 'text', connector: 'mock', prompt: 'Queue test' } as const
  const job = await createGeneration(owner, input)
  assert.ok(job)
  const claims = (await Promise.all([claimQueuedGenerations(), claimQueuedGenerations()])).flat()
  assert.equal(claims.length, 1)
  assert.equal(claims[0].ownerId, owner)
  const expire = () => db.update(generation).set({
    updatedAt: sql`now() - interval '25 minutes'`,
  }).where(eq(generation.id, job.id))
  await expire()
  const [replacement] = await claimQueuedGenerations()
  assert.equal(replacement.attempts, 2)
  const generate = t.mock.method(mockConnector, 'generate')
  await processGeneration(claims[0])
  assert.equal(generate.mock.callCount(), 0)
  assert.equal((await getGeneration(owner, job.id)).status, 'running')
  generate.mock.mockImplementationOnce(async () => { throw new Error('Transient failure') })
  await Promise.all([processGeneration(replacement), processGeneration(replacement)])
  assert.equal(generate.mock.callCount(), 1)
  assert.equal((await getGeneration(owner, job.id)).status, 'queued')
  assert.deepEqual(await claimQueuedGenerations(), [])
  await db.update(generation).set({ nextAttemptAt: null }).where(eq(generation.id, job.id))
  assert.equal((await claimQueuedGenerations())[0].attempts, 3)
  await expire()
  assert.deepEqual(await claimQueuedGenerations(), [])
  assert.equal((await getGeneration(owner, job.id)).status, 'failed')
  assert.deepEqual(alerts.map(body => JSON.parse(body)), [
    { event: 'generation.failed', level: 'error', jobId: job.id, attempt: 3 },
  ])
  await retryGeneration(owner, job.id)
  const [reset] = await claimQueuedGenerations()
  assert.equal(reset.attempts, 1)
  await processGeneration(reset)
  assert.equal((await getGeneration(owner, job.id)).status, 'succeeded')
  const submissions = await Promise.all(Array.from({ length: 10 }, () => createGeneration(owner, input)))
  assert.equal(submissions.filter(Boolean).length, 5)
  await db.update(generation).set({ status: 'failed' }).where(eq(generation.id, job.id))
  assert.equal(await retryGeneration(owner, job.id), null)
  t.mock.method(auth.api, 'getSession', async () => ({ user: { id: owner } }))
  const submit = (prompt: string) => app.request('/api/generations', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...input, prompt }),
  })
  assert.equal((await submit('x'.repeat(4001))).status, 400)
  assert.equal((await submit('x'.repeat(4000))).status, 429)
  assert.equal((await app.request('/api/generations/' + job.id + '/retry', { method: 'POST' })).status, 429)
  await db.update(generation).set({ updatedAt: sql`now() - interval '31 days'` })
    .where(eq(generation.ownerId, owner))
  const [recent] = await db.insert(generation).values({ ...input, ownerId: owner, status: 'succeeded' }).returning()
  await pruneGenerations()
  assert.equal(await getGeneration(owner, job.id), undefined)
  assert.ok(await getGeneration(owner, recent.id))
  assert.equal((await db.select().from(generation).where(eq(generation.ownerId, owner))).length, 6)
})
