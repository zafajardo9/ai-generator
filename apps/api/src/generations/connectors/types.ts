export type GenerationType = 'image' | 'video' | 'text'

export interface GenerationInput {
  type: GenerationType
  prompt: string
  signal?: AbortSignal
}

export interface GenerationOutput {
  mimeType: string
  bytes?: Uint8Array
  text?: string
  filename?: string
}

export interface GenerationConnector {
  id: string
  label: string
  supports: readonly GenerationType[]
  generate(input: GenerationInput): Promise<GenerationOutput>
}
