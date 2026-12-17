import { env } from '../env'

type Job = { id: string, attempts: number }
type Event = 'claimed' | 'succeeded' | 'retry_scheduled' | 'failed'

export async function jobEvent(event: Event, job: Job) {
  // Only allow fields that cannot contain provider payloads or user content.
  const body = JSON.stringify({
    event: 'generation.' + event,
    level: event === 'failed' ? 'error' : 'info',
    jobId: job.id,
    attempt: job.attempts,
  })
  if (event !== 'failed') return console.log(body)
  console.error(body)
  if (!env.WORKER_FAILURE_WEBHOOK) return
  try {
    const response = await fetch(env.WORKER_FAILURE_WEBHOOK, {
      method: 'POST', body, headers: { 'content-type': 'application/json' },
      signal: AbortSignal.timeout(5000), redirect: 'error',
    })
    if (!response.ok) throw new Error()
  } catch {
    console.error(JSON.stringify({ event: 'worker.alert_failed', jobId: job.id }))
  }
}
