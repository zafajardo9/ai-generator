import assert from 'node:assert/strict'
import test from 'node:test'
import { eq } from 'drizzle-orm'
import { db } from '../src/db'
import { user } from '../src/db/schema'
import { createConnection, getConnection, listConnections, updateConnection } from '../src/connections/controllers/connections'
import { resolveConnector } from '../src/generations/connectors/resolve'
import { decryptSecret } from '../src/lib/crypto'

const database = new URL(process.env.TEST_DATABASE_URL!)
assert.equal(database.href, new URL(process.env.DATABASE_URL!).href)
assert.equal(database.pathname, '/forge_test')
assert.equal(database.search, '')
assert.ok(['127.0.0.1', 'localhost'].includes(database.hostname))

test('stored credentials stay encrypted and isolated through provider edits', async t => {
  const owner = crypto.randomUUID()
  await db.insert(user).values({ id: owner, name: 'QA', email: owner + '@example.com' })
  t.after(async () => {
    await db.delete(user).where(eq(user.id, owner))
    await db.$client.end()
  })
  const key = crypto.randomUUID()
  const rotated = crypto.randomUUID()
  const requests: Request[] = []
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    requests.push(new Request(url, init))
    return Response.json({ choices: [{ message: { content: 'ok' } }], content: [{ type: 'text', text: 'ok' }] })
  })
  for (const provider of ['openai', 'anthropic', 'deepseek', 'custom'] as const) {
    const input = { provider, baseUrl: 'https://fixture.example', textModel: 'test-model' }
    const created = await createConnection(owner, { ...input, apiKey: key })
    assert.equal('apiKey' in created, false)
    await assert.rejects(resolveConnector(crypto.randomUUID(), created.id), /not found/)
    const saved = await getConnection(owner, created.id)
    assert.ok(saved.apiKey && !saved.apiKey.includes(key))
    assert.equal(decryptSecret(saved.apiKey), key)
    const updated = await updateConnection(owner, created.id, { ...input, label: 'Edited' })
    assert.equal('apiKey' in updated, false)
    assert.equal((await getConnection(owner, created.id)).apiKey, saved.apiKey)
    await updateConnection(owner, created.id, { ...input, apiKey: rotated })
    const connector = await resolveConnector(owner, created.id)
    const result = await connector.generate({ type: 'text', prompt: 'test' })
    assert.equal(result.text, 'ok')
    const request = requests.pop()!
    assert.equal((await request.json()).model, input.textModel)
    if (provider === 'anthropic') assert.equal(request.headers.get('x-api-key'), rotated)
    else assert.equal(request.headers.get('authorization'), 'Bearer ' + rotated)
  }
  const publicRows = await listConnections(owner)
  assert.equal(publicRows.length, 4)
  assert.ok(publicRows.every(row => row.hasKey && !('apiKey' in row)))
})
