import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto'
import { env } from '../env'

function keyMaterial() {
  return createHash('sha256').update(env.CREDENTIALS_KEY ?? env.BETTER_AUTH_SECRET).digest()
}

export function encryptSecret(plain: string): string {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', keyMaterial(), iv)
  const encrypted = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()])
  return [iv.toString('base64'), cipher.getAuthTag().toString('base64'), encrypted.toString('base64')].join('.')
}

export function decryptSecret(payload: string): string {
  const [iv, tag, data] = payload.split('.')
  if (!iv || !tag || !data) throw new Error('Stored credential is malformed.')
  const decipher = createDecipheriv('aes-256-gcm', keyMaterial(), Buffer.from(iv, 'base64'))
  decipher.setAuthTag(Buffer.from(tag, 'base64'))
  const decrypted = Buffer.concat([decipher.update(Buffer.from(data, 'base64')), decipher.final()])
  return decrypted.toString('utf8')
}
