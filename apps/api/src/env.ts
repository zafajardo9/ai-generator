import 'dotenv/config'
import { z } from 'zod'

const emptyToUndefined = (value: unknown) =>
  typeof value === 'string' && value.trim() === '' ? undefined : value

const optionalString = z.preprocess(emptyToUndefined, z.string().min(1).optional())
const optionalUrl = z.preprocess(emptyToUndefined, z.url().optional())

export const env = z.object({
  DATABASE_URL: z.url(),
  BETTER_AUTH_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(32),
  CREDENTIALS_KEY: z.preprocess(emptyToUndefined, z.string().min(32).optional()),
  WEB_ORIGIN: optionalUrl,
  PORT: z.preprocess(emptyToUndefined, z.coerce.number().int().min(1).max(65535).default(8787)),
  OPENAI_API_KEY: optionalString,
  OPENAI_BASE_URL: z.preprocess(emptyToUndefined, z.url().default('https://api.openai.com/v1')),
  OPENAI_IMAGE_MODEL: z.preprocess(emptyToUndefined, z.string().min(1).default('gpt-image-1')),
  OPENAI_TEXT_MODEL: z.preprocess(emptyToUndefined, z.string().min(1).default('gpt-4o-mini')),
  REPLICATE_API_TOKEN: optionalString,
  REPLICATE_VIDEO_VERSION: optionalString,
  R2_ACCOUNT_ID: optionalString,
  R2_ACCESS_KEY_ID: optionalString,
  R2_SECRET_ACCESS_KEY: optionalString,
  R2_BUCKET: optionalString,
  R2_PUBLIC_BASE_URL: optionalUrl,
  MEDIA_DIR: optionalString,
  WORKER_FAILURE_WEBHOOK: optionalUrl,
  WORKER_POLL_MS: z.preprocess(emptyToUndefined, z.coerce.number().int().min(250).default(2000)),
}).parse(process.env)
