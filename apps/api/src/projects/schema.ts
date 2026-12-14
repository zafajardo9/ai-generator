import { z } from 'zod'

export const createProjectInput = z.object({
  name: z.string().trim().min(1).max(120),
})

export const projectId = z.object({ id: z.uuid() })
