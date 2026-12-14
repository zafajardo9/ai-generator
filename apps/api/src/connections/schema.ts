import { z } from 'zod'

const emptyToUndefined = (value: unknown) =>
  typeof value === 'string' && value.trim() === '' ? undefined : value

export const providerId = z.enum(['openai', 'anthropic', 'deepseek', 'custom', 'mock'])

export const createConnectionInput = z.object({
  provider: providerId,
  label: z.preprocess(emptyToUndefined, z.string().trim().min(1).max(80).optional()),
  apiKey: z.preprocess(emptyToUndefined, z.string().trim().min(1).max(500).optional()),
  baseUrl: z.preprocess(emptyToUndefined, z.url().optional()),
  imageModel: z.preprocess(emptyToUndefined, z.string().trim().max(120).optional()),
  textModel: z.preprocess(emptyToUndefined, z.string().trim().max(120).optional()),
})

export const connectionId = z.object({ id: z.uuid() })

export type CreateConnectionInput = z.infer<typeof createConnectionInput>
