import { db } from './db'
import { pruneGenerations } from './generations/retention'

try {
  console.log(JSON.stringify({ event: 'retention.completed', removed: await pruneGenerations() }))
} catch {
  console.error(JSON.stringify({ event: 'retention.failed' }))
  process.exitCode = 1
} finally {
  await db.$client.end()
}
