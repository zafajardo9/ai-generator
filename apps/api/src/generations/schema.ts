import { z } from 'zod'

export const generationType = z.enum(['image', 'video', 'text'])

export const createGenerationInput = z.object({
  type: generationType,
  connector: z.union([z.literal('mock'), z.literal('replicate'), z.uuid()]),
  prompt: z.string().trim().min(1).max(4000),
  projectId: z.uuid().optional(),
})

export const generationId = z.object({ id: z.uuid() })

export type CreateGenerationInput = z.infer<typeof createGenerationInput>
