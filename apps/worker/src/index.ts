import 'dotenv/config'
import { runWorkerLoop } from '@forge/api/worker'

const controller = new AbortController()

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => controller.abort())
}

runWorkerLoop(controller.signal).catch((error) => {
  console.error('generation worker stopped unexpectedly:', error)
  process.exitCode = 1
})
