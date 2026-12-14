import type { GenerationConnector, GenerationOutput } from './types'

const entities: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  "'": '&apos;',
  '"': '&quot;',
}

function escapeXml(value: string) {
  return value.replace(/[&<>'"]/g, (char) => entities[char] ?? char)
}

function wrap(text: string, width: number) {
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    if ((line + ' ' + word).trim().length > width) {
      if (line) lines.push(line)
      line = word
    } else {
      line = (line + ' ' + word).trim()
    }
  }
  if (line) lines.push(line)
  return lines.slice(0, 6)
}

function placeholderSvg(title: string, prompt: string, accent: string) {
  const lines = wrap(prompt, 38)
  const body = lines
    .map((line, index) => `<tspan x="512" dy="${index === 0 ? 0 : 46}">${escapeXml(line)}</tspan>`)
    .join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" role="img">
  <rect width="1024" height="1024" fill="#f4f6f9"/>
  <rect x="48" y="48" width="928" height="928" rx="28" fill="#ffffff" stroke="#dbe1eb" stroke-width="4"/>
  <circle cx="512" cy="300" r="72" fill="${accent}" opacity="0.14"/>
  <path d="M512 256v48M512 344v-8M472 300h88" stroke="${accent}" stroke-width="16" stroke-linecap="round"/>
  <text x="512" y="430" text-anchor="middle" font-family="system-ui, sans-serif" font-size="34" font-weight="700" fill="#172338">${escapeXml(title)}</text>
  <text x="512" y="530" text-anchor="middle" font-family="system-ui, sans-serif" font-size="28" fill="#55617a">${body}</text>
  <text x="512" y="880" text-anchor="middle" font-family="system-ui, sans-serif" font-size="24" fill="#8b95a8">Mock output - configure a provider for real media</text>
</svg>`
}

export const mockConnector: GenerationConnector = {
  id: 'mock',
  label: 'Mock (no credentials)',
  supports: ['image', 'video', 'text'],
  async generate({ type, prompt }): Promise<GenerationOutput> {
    if (type === 'text') {
      return {
        mimeType: 'text/plain',
        text: `Draft for: ${prompt}\n\nThis is a mock caption generated without a provider. Configure a connector key to use a real model.`,
      }
    }

    const title = type === 'video' ? 'Video preview (mock)' : 'Image preview (mock)'
    const accent = type === 'video' ? '#244ed1' : '#0f766e'
    const svg = placeholderSvg(title, prompt, accent)
    return {
      mimeType: 'image/svg+xml',
      bytes: new TextEncoder().encode(svg),
      filename: `${type}.svg`,
    }
  },
}
