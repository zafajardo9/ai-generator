import { env } from '../env'
import { runWorkerOnce } from './process'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function runWorkerLoop(signal?: AbortSignal): Promise<void> {
  console.log('generation worker started')
  while (!signal?.aborted) {
    try {
      const processed = await runWorkerOnce()
      if (processed === 0) await delay(env.WORKER_POLL_MS)
    } catch (error) {
      console.error('generation worker iteration failed:', error)
      await delay(env.WORKER_POLL_MS)
    }
  }
  console.log('generation worker stopped')
}
