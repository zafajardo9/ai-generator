/**
 * A provider request failed. `retryable` is false for errors another attempt
 * cannot fix (bad key, unknown model, rejected prompt), so the worker fails the
 * job at once instead of spending more provider calls.
 */
export class ProviderError extends Error {
  readonly retryable: boolean

  constructor(message: string, retryable: boolean) {
    super(message)
    this.name = 'ProviderError'
    this.retryable = retryable
  }
}

const retryableStatus = (status: number) => status === 408 || status === 409 || status === 429 || status >= 500

function hint(status: number) {
  if (status === 401 || status === 403) return 'Check the API key on this connection.'
  if (status === 404) return 'Check the model name and base URL on this connection.'
  if (status === 429) return 'The provider is rate limiting this key.'
  return ''
}

/** Reads a provider's error body (OpenAI- and Anthropic-style) without echoing secrets. */
export async function providerError(response: Response, action: string): Promise<ProviderError> {
  let detail = ''
  try {
    const body = await response.json() as { error?: { message?: unknown } | string; message?: unknown }
    const raw = typeof body.error === 'string' ? body.error : body.error?.message ?? body.message
    if (typeof raw === 'string') {
      detail = raw.replace(/\s+/g, ' ')
        // Providers echo part of a rejected key ("Incorrect API key provided: sk-ab***yz").
        .replace(/\b(sk|key|r8|AIza)[-_A-Za-z0-9*.]{6,}/g, '[redacted]')
        .trim().slice(0, 300)
    }
  } catch {
    // Body was not JSON; the status code is all we report.
  }
  const parts = [`${action} failed (${response.status})${detail ? `: ${detail}` : '.'}`, hint(response.status)]
  return new ProviderError(parts.filter(Boolean).join(' '), retryableStatus(response.status))
}
