import assert from 'node:assert/strict'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import test from 'node:test'
import { env } from '../src/env'

Object.assign(env, { MEDIA_DIR: await mkdtemp(`${tmpdir()}/forge-media-test-`) })
const { providerError } = await import('../src/generations/connectors/errors')
const { createOpenAICompatibleConnector } = await import('../src/generations/connectors/openai-compatible')
const { createAnthropicConnector } = await import('../src/generations/connectors/anthropic')
const { getStorage, readLocalMedia, localMediaPath } = await import('../src/storage')

test('provider errors keep the message, redact keys and classify retries', async () => {
  const bad = await providerError(Response.json(
    { error: { message: 'Incorrect API key provided: sk-proj-abc123***xyz9.' } }, { status: 401 }), 'Image generation')
  assert.equal(bad.retryable, false)
  assert.match(bad.message, /^Image generation failed \(401\): Incorrect API key provided: \[redacted\]/)
  assert.doesNotMatch(bad.message, /abc123/)
  assert.match(bad.message, /Check the API key/)

  const busy = await providerError(new Response('overloaded', { status: 529 }), 'Text generation')
  assert.equal(busy.retryable, true)
  assert.equal((await providerError(new Response('{}', { status: 429 }), 'x')).retryable, true)
  assert.equal((await providerError(new Response('{}', { status: 400 }), 'x')).retryable, false)
})

test('OpenAI-compatible image returns bytes from b64_json', async t => {
  t.mock.method(globalThis, 'fetch', async (url: string, init?: RequestInit) => {
    assert.equal(url, 'https://api.example/v1/images/generations')
    assert.equal(new Headers(init?.headers).get('authorization'), 'Bearer key')
    assert.equal(JSON.parse(String(init?.body)).model, 'gpt-image-1')
    return Response.json({ data: [{ b64_json: Buffer.from('png').toString('base64') }] })
  })
  const connector = createOpenAICompatibleConnector({ id: 'c', label: 'c', apiKey: 'key',
    baseUrl: 'https://api.example/v1/', textModel: 't', imageModel: 'gpt-image-1', supportsImage: true })
  const output = await connector.generate({ type: 'image', prompt: 'A lighthouse' })
  assert.equal(new TextDecoder().decode(output.bytes), 'png')
})

test('Anthropic refusals fail without retry', async t => {
  t.mock.method(globalThis, 'fetch', async (_url: string, init?: RequestInit) => {
    assert.equal(JSON.parse(String(init?.body)).model, 'claude-opus-5-5')
    return Response.json({ stop_reason: 'refusal', stop_details: { explanation: 'Not allowed.' }, content: [] })
  })
  const connector = createAnthropicConnector({ id: 'a', label: 'a', apiKey: 'k',
    baseUrl: 'https://api.anthropic.com', textModel: 'claude-opus-5-5' })
  await assert.rejects(connector.generate({ type: 'text', prompt: 'x' }),
    (error: Error & { retryable?: boolean }) => error.retryable === false && /declined/.test(error.message))
})

test('local disk storage keeps large media and rejects path escapes', async () => {
  const key = 'generations/user-1/job/claim.png'
  const url = await getStorage().put(key, new Uint8Array(3 * 1024 * 1024), 'image/png')
  assert.equal(url, `/api/media/${key}`)
  const file = await readLocalMedia(key)
  assert.equal(file?.contentType, 'image/png')
  assert.equal(file?.bytes.byteLength, 3 * 1024 * 1024)
  assert.equal(localMediaPath('../../etc/passwd'), undefined)
  assert.equal(await readLocalMedia('../outside'), undefined)
})
