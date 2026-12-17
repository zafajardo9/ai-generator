import assert from 'node:assert/strict'
import test from 'node:test'
import { env } from '../src/env'
import { getStorage } from '../src/storage'
Object.assign(env, { REPLICATE_API_TOKEN: 'test', REPLICATE_VIDEO_VERSION: 'model' })
const { replicateVideoConnector } = await import('../src/generations/connectors/replicate')

test('Replicate polls and downloads without forwarding credentials', async t => {
  const calls: string[] = []
  t.mock.method(globalThis, 'fetch', async (url: string, init?: RequestInit) => {
    calls.push(url)
    if (url === 'https://media.example/video.mp4') {
      assert.equal(init?.headers, undefined)
      return new Response('fixture', { headers: { 'Content-Type': 'video/mp4' } })
    }
    assert.equal(new Headers(init?.headers).get('authorization'), 'Bearer test')
    if (init?.method === 'POST') {
      assert.deepEqual(JSON.parse(String(init.body)), { version: 'model', input: { prompt: 'Clouds' } })
      return Response.json({ id: 'abc', status: 'processing' })
    }
    return Response.json({ status: 'succeeded', output: ['https://media.example/video.mp4'] })
  })
  const output = await replicateVideoConnector.generate({ type: 'video', prompt: 'Clouds' })
  assert.equal(output.mimeType, 'video/mp4')
  assert.equal(new TextDecoder().decode(output.bytes), 'fixture')
  assert.deepEqual(calls, ['https://api.replicate.com/v1/predictions',
    'https://api.replicate.com/v1/predictions/abc', 'https://media.example/video.mp4'])
})

test('R2 signs PUT and returns a public URL for large media', async t => {
  Object.assign(env, { R2_ACCOUNT_ID: 'account', R2_BUCKET: 'media', R2_ACCESS_KEY_ID: 'key',
    R2_SECRET_ACCESS_KEY: 'secret', R2_PUBLIC_BASE_URL: 'https://media.example/' })
  t.mock.method(globalThis, 'fetch', async (req: Request) => {
    assert.equal(req.method, 'PUT')
    assert.equal(req.url, 'https://account.r2.cloudflarestorage.com/media/user/job.mp4')
    assert.match(req.headers.get('authorization')!, /^AWS4-HMAC-SHA256/)
    assert.equal(req.headers.get('content-type'), 'video/mp4')
    assert.equal((await req.arrayBuffer()).byteLength, 2000000)
    return new Response(null, { status: 200 })
  })
  assert.equal(await getStorage().put('user/job.mp4', new Uint8Array(2000000), 'video/mp4'),
    'https://media.example/user/job.mp4')
})
