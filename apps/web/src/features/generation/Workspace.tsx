import { useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, Navigate } from '@tanstack/react-router'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { NativeSelect } from '@/components/ui/native-select'
import { Textarea } from '@/components/ui/textarea'
import { Toggle } from '@/components/ui/toggle'
import { cn } from '@/lib/utils'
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

const STATUS_CLASS: Record<Generation['status'], string> = {
  queued: 'bg-secondary text-secondary-foreground',
  running: 'bg-primary text-primary-foreground',
  succeeded: 'bg-success text-white',
  failed: 'bg-destructive text-white',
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
    queryKey: ['connectors', userId],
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
      setNotice('')
      await queryClient.invalidateQueries({ queryKey: ['generations', userId] })
    },
  })

  const retry = useMutation({
    mutationFn: (id: string) => retryGeneration(id),
    onSuccess: async () => {
      setNotice('')
      await queryClient.invalidateQueries({ queryKey: ['generations', userId] })
    },
  })

  if (session.isPending) return <p role="status" className="text-sm text-muted-foreground">Checking session…</p>
  if (session.error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>Could not verify your session. Refresh to try again.</AlertDescription>
      </Alert>
    )
  }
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
    <div className="workspace grid gap-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:items-start">
      <Card className="composer min-w-0">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">Studio</h1>
            <Button variant="secondary" type="button" onClick={signOut}>Sign out</Button>
          </div>
          <CardDescription>
            Describe what you need. Pick a connector and an output type, then generate.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <p className="text-sm text-muted-foreground">
            Need another provider?{' '}
            <Link
              to="/connections"
              className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
            >
              Manage connections
            </Link>
            .
          </p>

          <div
            role="group"
            aria-label="Output type"
            className="type-tabs inline-flex w-fit flex-wrap gap-1 rounded-full border border-border bg-muted p-1"
          >
            {TYPES.map((option) => (
              <Toggle
                key={option.id}
                pressed={type === option.id}
                onPressedChange={(pressed) => {
                  if (pressed) setType(option.id)
                }}
                className="rounded-full px-4 aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm"
              >
                {option.label}
              </Toggle>
            ))}
          </div>

          <form
            className="grid gap-4"
            onSubmit={(event) => { event.preventDefault(); if (canGenerate) create.mutate() }}
          >
            <div className="grid gap-2">
              <Label htmlFor="connector">Connector</Label>
              <NativeSelect
                id="connector"
                value={connectorId}
                onChange={(event) => setConnectorId(event.target.value)}
                disabled={available.length === 0}
              >
                {available.map((connector) => (
                  <option key={connector.id} value={connector.id}>{connector.label}</option>
                ))}
              </NativeSelect>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="prompt">Prompt</Label>
              <Textarea
                id="prompt"
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="A bright product photo on a linen backdrop, soft morning light…"
                maxLength={4000}
                required
              />
            </div>

            {connectors.error && (
              <Alert variant="destructive">
                <AlertDescription>{connectors.error.message}</AlertDescription>
              </Alert>
            )}
            {available.length === 0 && !connectors.isPending && (
              <Alert variant="destructive">
                <AlertDescription>
                  No connector supports this output type. Configure a provider key.
                </AlertDescription>
              </Alert>
            )}
            {create.error && (
              <Alert variant="destructive">
                <AlertDescription>{create.error.message}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" disabled={!canGenerate} className="justify-self-start">
              {create.isPending ? 'Starting…' : 'Generate'}
            </Button>
          </form>

          <div className="grid gap-2">
            <Label htmlFor="post-draft">Post draft</Label>
            <Textarea
              id="post-draft"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Generated copy and assets are added here…"
            />
          </div>
          <p role="status" className="live-notice min-h-5 text-sm text-muted-foreground">{notice}</p>
        </CardContent>
      </Card>

      <Card className="results min-w-0">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold tracking-tight">Results</h2>
            <p
              role="status"
              aria-live="polite"
              className="live min-h-5 text-sm text-muted-foreground"
            >
              {latest ? `${STATUS_LABEL[latest.status]}: ${latest.type}` : ''}
            </p>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3">
          {generations.isPending && (
            <p role="status" className="text-sm text-muted-foreground">Loading generations…</p>
          )}
          {generations.error && (
            <Alert variant="destructive">
              <AlertDescription>{generations.error.message}</AlertDescription>
            </Alert>
          )}
          {retry.error && (
            <Alert variant="destructive">
              <AlertDescription>{retry.error.message}</AlertDescription>
            </Alert>
          )}
          {generations.data?.length === 0 && (
            <p className="empty text-sm text-muted-foreground">
              No generations yet. Describe an image or video and choose a connector.
            </p>
          )}

          {!!generations.data?.length && (
            <ul className="generation-list grid gap-3">
              {generations.data.map((generation, index) => (
                <li
                  key={generation.id}
                  className="generation grid gap-3 rounded-lg border border-border bg-card p-4"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div className="generation-head flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      aria-live={index > 0 ? 'polite' : undefined}
                      className={cn('status-pill', `status-${generation.status}`, STATUS_CLASS[generation.status])}
                    >
                      {STATUS_LABEL[generation.status]}
                    </Badge>
                    <span className="meta text-xs text-muted-foreground">
                      {generation.type} · {generation.connector}
                    </span>
                  </div>
                  <p className="generation-prompt text-sm text-muted-foreground">{generation.prompt}</p>

                  {generation.status === 'succeeded' && generation.type === 'text' && generation.resultText && (
                    <p className="generation-text text-sm whitespace-pre-wrap">{generation.resultText}</p>
                  )}
                  {generation.status === 'succeeded' && generation.type !== 'text' && generation.resultUrl && (
                    generation.mimeType?.startsWith('video/')
                      ? (
                        <video
                          className="generation-media max-h-[22rem] w-full rounded-lg border border-border bg-muted object-contain"
                          src={generation.resultUrl}
                          controls
                          aria-label={`Generated ${generation.type} for: ${generation.prompt}`}
                        />
                      )
                      : (
                        <img
                          className="generation-media max-h-[22rem] w-full rounded-lg border border-border bg-muted object-contain"
                          src={generation.resultUrl}
                          alt={`Generated ${generation.type} for: ${generation.prompt}`}
                        />
                      )
                  )}
                  {generation.status === 'failed' && generation.error && (
                    <Alert variant="destructive">
                      <AlertDescription>{generation.error}</AlertDescription>
                    </Alert>
                  )}

                  <div className="actions flex flex-wrap gap-2">
                    {generation.status === 'failed' && (
                      <Button
                        type="button"
                        variant="secondary"
                        disabled={retry.isPending}
                        onClick={() => retry.mutate(generation.id)}
                      >
                        Retry
                      </Button>
                    )}
                    {generation.status === 'succeeded' && (
                      <Button type="button" variant="secondary" onClick={() => useInPost(generation)}>
                        Use in post
                      </Button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
