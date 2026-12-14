import { useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, Navigate } from '@tanstack/react-router'
import { auth } from '../../lib/auth'
import { createGeneration, listConnectors, listGenerations, retryGeneration } from './api'
import type { Generation, GenerationType } from './types'

const TYPES: Array<{ id: GenerationType; label: string }> = [
  { id: 'image', label: 'Image' },
  { id: 'video', label: 'Video' },
  { id: 'text', label: 'Post copy' },
]

const STATUS_LABEL: Record<Generation['status'], string> = {
  queued: 'Queued',
  running: 'Generating',
  succeeded: 'Ready',
  failed: 'Failed',
}

export default function Workspace() {
  const session = auth.useSession()
  const queryClient = useQueryClient()
  const [type, setType] = useState<GenerationType>('image')
  const [connectorId, setConnectorId] = useState('')
  const [prompt, setPrompt] = useState('')
  const [draft, setDraft] = useState('')
  const [notice, setNotice] = useState('')

  const userId = session.data?.user.id

  const connectors = useQuery({
    queryKey: ['connectors'],
    queryFn: listConnectors,
    enabled: Boolean(userId),
  })

  const generations = useQuery({
    queryKey: ['generations', userId],
    queryFn: listGenerations,
    enabled: Boolean(userId),
    refetchInterval: (query) => {
      const rows = query.state.data as Generation[] | undefined
      return rows?.some((row) => row.status === 'queued' || row.status === 'running') ? 1500 : false
    },
  })

  const available = useMemo(
    () => (connectors.data ?? []).filter((connector) => connector.supports.includes(type)),
    [connectors.data, type],
  )

  useEffect(() => {
    if (available.length > 0 && !available.some((connector) => connector.id === connectorId)) {
      setConnectorId(available[0].id)
    }
  }, [available, connectorId])

  const create = useMutation({
    mutationFn: () => createGeneration({ type, connector: connectorId, prompt: prompt.trim() }),
    onSuccess: async () => {
      setPrompt('')
      setNotice(`Queued a ${type} generation.`)
      await queryClient.invalidateQueries({ queryKey: ['generations', userId] })
    },
  })

  const retry = useMutation({
    mutationFn: (id: string) => retryGeneration(id),
    onSuccess: async () => {
      setNotice('Re-queued the generation.')
      await queryClient.invalidateQueries({ queryKey: ['generations', userId] })
    },
  })

  if (session.isPending) return <p role="status">Checking session…</p>
  if (session.error) return <p role="alert">Could not verify your session. Refresh to try again.</p>
  if (!session.data) return <Navigate to="/auth/sign-in" replace />

  const latest = generations.data?.[0]
  const canGenerate = prompt.trim().length > 0 && connectorId.length > 0 && !create.isPending

  function useInPost(generation: Generation) {
    const parts = [generation.resultText, generation.prompt].filter(
      (value): value is string => Boolean(value && value.trim()),
    )
    setDraft((current) => [...(current.trim() ? [current.trim()] : []), ...parts].join('\n\n'))
    setNotice('Added to the post draft.')
  }

  async function signOut() {
    queryClient.clear()
    await auth.signOut()
  }

  return (
    <div className="workspace">
      <section className="composer">
        <div className="heading">
          <h1>Studio</h1>
          <button className="secondary" type="button" onClick={signOut}>Sign out</button>
        </div>
        <p className="lede">Describe what you need. Pick a connector and an output type, then generate.</p>
        <p className="meta">
          Need another provider? <Link to="/connections">Manage connections</Link>.
        </p>

        <div className="type-tabs" role="group" aria-label="Output type">
          {TYPES.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={type === option.id}
              onClick={() => setType(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <form onSubmit={(event) => { event.preventDefault(); if (canGenerate) create.mutate() }}>
          <label>
            Connector
            <select
              value={connectorId}
              onChange={(event) => setConnectorId(event.target.value)}
              disabled={available.length === 0}
            >
              {available.map((connector) => (
                <option key={connector.id} value={connector.id}>{connector.label}</option>
              ))}
            </select>
          </label>

          <label>
            Prompt
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="A bright product photo on a linen backdrop, soft morning light…"
              maxLength={4000}
              required
            />
          </label>

          {connectors.error && <p role="alert">{connectors.error.message}</p>}
          {available.length === 0 && !connectors.isPending && (
            <p role="alert">No connector supports this output type. Configure a provider key.</p>
          )}
          {create.error && <p role="alert">{create.error.message}</p>}

          <button type="submit" disabled={!canGenerate}>
            {create.isPending ? 'Starting…' : 'Generate'}
          </button>
        </form>

        <label>
          Post draft
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Generated copy and assets are added here…"
          />
        </label>
      </section>

      <section className="results">
        <div className="heading">
          <h2>Results</h2>
          <p role="status" aria-live="polite" className="live">
            {latest ? `${STATUS_LABEL[latest.status]}: ${latest.type}` : notice}
          </p>
        </div>

        {generations.isPending && <p role="status">Loading generations…</p>}
        {generations.error && <p role="alert">{generations.error.message}</p>}
        {retry.error && <p role="alert">{retry.error.message}</p>}
        {generations.data?.length === 0 && (
          <p className="empty">No generations yet. Describe an image or video and choose a connector.</p>
        )}

        {!!generations.data?.length && (
          <ul className="generation-list">
            {generations.data.map((generation, index) => (
              <li key={generation.id} className="generation" style={{ animationDelay: `${index * 30}ms` }}>
                <div className="generation-head">
                  <span className={`status-pill status-${generation.status}`}>
                    {STATUS_LABEL[generation.status]}
                  </span>
                  <span className="meta">{generation.type} · {generation.connector}</span>
                </div>
                <p className="generation-prompt">{generation.prompt}</p>

                {generation.status === 'succeeded' && generation.type === 'text' && generation.resultText && (
                  <p className="generation-text">{generation.resultText}</p>
                )}
                {generation.status === 'succeeded' && generation.type !== 'text' && generation.resultUrl && (
                  generation.mimeType?.startsWith('video/')
                    ? (
                      <video
                        className="generation-media"
                        src={generation.resultUrl}
                        controls
                        aria-label={`Generated ${generation.type} for: ${generation.prompt}`}
                      />
                    )
                    : (
                      <img
                        className="generation-media"
                        src={generation.resultUrl}
                        alt={`Generated ${generation.type} for: ${generation.prompt}`}
                      />
                    )
                )}
                {generation.status === 'failed' && generation.error && <p role="alert">{generation.error}</p>}

                <div className="actions">
                  {generation.status === 'failed' && (
                    <button
                      type="button"
                      className="secondary"
                      disabled={retry.isPending}
                      onClick={() => retry.mutate(generation.id)}
                    >
                      Retry
                    </button>
                  )}
                  {generation.status === 'succeeded' && (
                    <button type="button" className="secondary" onClick={() => useInPost(generation)}>
                      Use in post
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
