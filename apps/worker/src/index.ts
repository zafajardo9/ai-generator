import 'dotenv/config'
import { runWorkerLoop } from '@forge/api/worker'

const controller = new AbortController()

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => controller.abort())
}

runWorkerLoop(controller.signal).catch(() => {
  console.error(JSON.stringify({ event: 'worker.stopped_unexpectedly' }))
  process.exitCode = 1
})
