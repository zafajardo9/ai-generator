import { sql } from 'drizzle-orm'
import { db } from '../db'

export async function pruneGenerations() {
  let removed = 0
  while (true) {
    const batch = await db.execute(sql`
      DELETE FROM generation WHERE id IN (
        SELECT id FROM generation
        WHERE status IN ('succeeded', 'failed')
          AND updated_at < now() - interval '30 days'
        ORDER BY updated_at
        LIMIT 500 FOR UPDATE SKIP LOCKED
      )
    `)
    removed += batch.rowCount ?? 0
    if (batch.rowCount !== 500) return removed
  }
}
