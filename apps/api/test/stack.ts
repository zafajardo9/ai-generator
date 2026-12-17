import { app } from '../src/app'
import { mockConnector } from '../src/generations/connectors/mock'
import { runWorkerLoop } from '../src/generations/worker'

if (process.env.DATABASE_URL !== process.env.TEST_DATABASE_URL && process.env.DATABASE_URL !== 'postgres://localhost/forge_test') {
  throw new Error('Use the Playwright test database.')
}

// Inject a failure only inside the isolated test worker.
const generate = mockConnector.generate
const failed = new Map<string, number>()
mockConnector.generate = async input => {
  if (input.prompt.startsWith('Fail until retry ') && (failed.get(input.prompt) ?? 0) < 3) {
    failed.set(input.prompt, (failed.get(input.prompt) ?? 0) + 1)
    throw new Error('Simulated connector failure')
  }
  return generate(input)
}

// Keep provider traffic inside this test process. Exercise the real connector,
// signed upload and public URL handling, including the browser's video decoder.
const objects = new Map<string, Blob>()
let clip: Blob
app.post('/api/test-clip', async c => {
  clip = new Blob([await c.req.arrayBuffer()], { type: 'video/webm' })
  return c.body(null, 204)
})
app.get('/api/test-media/*', c => {
  const blob = objects.get(c.req.path.slice('/api/test-media/'.length))
  return blob ? new Response(blob, { headers: { 'content-type': blob.type } }) : c.notFound()
})

globalThis.fetch = async (input, init) => {
  const req = new Request(input, init)
  const url = new URL(req.url)
  if (url.hostname === 'test.r2.cloudflarestorage.com' && req.method === 'PUT' &&
      req.headers.get('authorization')?.startsWith('AWS4-HMAC-SHA256')) {
    objects.set(url.pathname.slice('/test/'.length), await req.blob())
    return new Response(null, { status: 200 })
  }
  if (url.href === 'https://api.replicate.com/v1/predictions') {
    return Response.json({ status: 'starting', id: 'fixture' })
  }
  if (url.href === 'https://api.replicate.com/v1/predictions/fixture') {
    return Response.json({ status: 'succeeded', output: 'https://fixture.example/video' })
  }
  if (url.href === 'https://fixture.example/video') return new Response(clip, { headers: { 'content-type': clip.type } })
  throw new Error('Unexpected test network request')
}

await import('../src/server')
await runWorkerLoop()
