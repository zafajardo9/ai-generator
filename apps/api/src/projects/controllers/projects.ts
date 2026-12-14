import { and, desc, eq } from 'drizzle-orm'
import { db } from '../../db'
import { project } from '../../db/schema'

const fields = {
  id: project.id,
  name: project.name,
  createdAt: project.createdAt,
}

export function listProjects(ownerId: string) {
  return db.select(fields).from(project).where(eq(project.ownerId, ownerId))
    .orderBy(desc(project.createdAt), desc(project.id))
}

export async function createProject(ownerId: string, name: string) {
  const [created] = await db.insert(project).values({ ownerId, name }).returning(fields)
  return created
}

export async function getProject(ownerId: string, id: string) {
  const [result] = await db.select(fields).from(project)
    .where(and(eq(project.ownerId, ownerId), eq(project.id, id))).limit(1)
  return result
}
