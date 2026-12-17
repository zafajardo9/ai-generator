import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { NativeSelect } from '@/components/ui/native-select'
import { auth } from '../../lib/auth'
import { saveConnection, deleteConnection, listConnections, listProviders } from './api'
import type { Connection, ProviderId } from './types'

export default function Connections() {
  const session = auth.useSession()
  const queryClient = useQueryClient()
  const userId = session.data?.user.id

  const providers = useQuery({ queryKey: ['providers'], queryFn: listProviders, enabled: Boolean(userId) })
  const connections = useQuery({
    queryKey: ['connections', userId],
    queryFn: listConnections,
    enabled: Boolean(userId),
  })

  const [provider, setProvider] = useState<ProviderId>('openai')
  const [label, setLabel] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [baseUrl, setBaseUrl] = useState('')
  const [imageModel, setImageModel] = useState('')
  const [textModel, setTextModel] = useState('')
  const [notice, setNotice] = useState('')
  const [editing, setEditing] = useState<Connection>()

  const meta = providers.data?.find((option) => option.id === provider)
  const selectable = providers.data ?? []

  function edit(connection?: Connection) {
    setEditing(connection)
    setProvider(connection?.provider ?? 'openai')
    setLabel(connection?.label ?? '')
    setBaseUrl(connection?.baseUrl ?? '')
    setTextModel(connection?.textModel ?? '')
    setImageModel(connection?.imageModel ?? '')
    setApiKey('')
    setNotice('')
    if (connection) {
      requestAnimationFrame(() => {
        document.getElementById('connection-label')?.focus()
      })
    }
  }

  const create = useMutation({
    mutationFn: () => saveConnection({
      provider,
      label: label || undefined,
      apiKey: apiKey || undefined,
      baseUrl: baseUrl || undefined,
      imageModel: imageModel || undefined,
      textModel: textModel || undefined,
    }, editing?.id),
    onSuccess: async () => {
      edit()
      setNotice('Connection saved.')
      await queryClient.invalidateQueries({ queryKey: ['connections', userId] })
      await queryClient.invalidateQueries({ queryKey: ['connectors'] })
    },
  })

  const remove = useMutation({
    mutationFn: (id: string) => deleteConnection(id),
    onSuccess: async () => {
      setNotice('Connection removed.')
      await queryClient.invalidateQueries({ queryKey: ['connections', userId] })
      await queryClient.invalidateQueries({ queryKey: ['connectors'] })
    },
  })

  const requiresBaseUrl = provider === 'custom'
  const needsKey = Boolean(meta?.requiresKey && (!editing?.hasKey || baseUrl.trim() !== (editing.baseUrl ?? '')))
  const canSave = Boolean(meta)
    && (!needsKey || apiKey.trim().length > 0)
    && (!requiresBaseUrl || baseUrl.trim().length > 0)

  return (
    <div className="connections grid max-w-3xl gap-4">
      <p className="lede text-sm text-muted-foreground">
        Add an AI provider with your own key. Keys are encrypted and never shown again.
      </p>

      {connections.isPending && (
        <p role="status" className="text-sm text-muted-foreground">Loading connections…</p>
      )}
      {connections.error && (
        <Alert variant="destructive">
          <AlertDescription>{connections.error.message}</AlertDescription>
        </Alert>
      )}
      {connections.data?.length === 0 && (
        <p className="empty text-sm text-muted-foreground">
          No provider connections yet. The mock connector is always available for testing.
        </p>
      )}

      {!!connections.data?.length && (
        <ul className="connection-list grid gap-3">
          {connections.data.map((connection) => (
            <li
              key={connection.id}
              className="connection grid gap-2 rounded-xl border border-border bg-card p-4"
            >
              <div className="connection-head flex flex-wrap items-center justify-between gap-2">
                <strong className="text-sm font-medium">{connection.label}</strong>
                <Badge variant="secondary" className="meta">{connection.provider}</Badge>
              </div>
              <p className="meta text-xs text-muted-foreground">
                {connection.hasKey ? 'Key saved' : 'No key'}
                {connection.baseUrl ? ` · ${connection.baseUrl}` : ''}
                {connection.textModel ? ` · text: ${connection.textModel}` : ''}
                {connection.imageModel ? ` · image: ${connection.imageModel}` : ''}
              </p>
              <div className="actions flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  disabled={create.isPending || remove.isPending}
                  onClick={() => edit(connection)}
                >
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={remove.isPending || create.isPending || editing?.id === connection.id}
                  onClick={() => {
                    if (window.confirm('Remove this connection?')) remove.mutate(connection.id)
                  }}
                >
                  Remove
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form
        className="grid gap-4 rounded-xl border border-border bg-card p-4"
        onSubmit={(event) => { event.preventDefault(); if (canSave) create.mutate() }}
      >
        <div className="grid gap-2">
          <Label htmlFor="connection-provider">Provider</Label>
          <NativeSelect
            id="connection-provider"
            disabled={Boolean(editing)}
            value={provider}
            onChange={(event) => {
              setProvider(event.target.value as ProviderId)
              setApiKey('')
              setBaseUrl('')
              setImageModel('')
              setTextModel('')
            }}
          >
            {selectable.map((option) => (
              <option key={option.id} value={option.id}>{option.label}</option>
            ))}
          </NativeSelect>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="connection-label">Label (optional)</Label>
          <Input
            id="connection-label"
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            maxLength={80}
            placeholder={meta?.label ?? 'My provider'}
          />
        </div>

        {meta?.requiresKey && (
          <div className="grid gap-2">
            <Label htmlFor="connection-api-key">
              API key {editing && (needsKey ? '(required for a new endpoint)' : '(leave blank to keep current key)')}
            </Label>
            <Input
              id="connection-api-key"
              type="password"
              value={apiKey}
              onChange={(event) => setApiKey(event.target.value)}
              autoComplete="off"
              required={needsKey}
            />
          </div>
        )}

        <div className="grid gap-2">
          <Label htmlFor="connection-base-url">
            Base URL {requiresBaseUrl ? '' : '(optional)'}
          </Label>
          <Input
            id="connection-base-url"
            value={baseUrl}
            onChange={(event) => setBaseUrl(event.target.value)}
            placeholder={meta?.defaultBaseUrl || 'https://…'}
            required={requiresBaseUrl}
          />
        </div>

        {meta?.supports.includes('image') && (
          <div className="grid gap-2">
            <Label htmlFor="connection-image-model">Image model (optional)</Label>
            <Input
              id="connection-image-model"
              value={imageModel}
              onChange={(event) => setImageModel(event.target.value)}
              placeholder={meta?.defaultImageModel ?? ''}
            />
          </div>
        )}

        {meta?.supports.includes('text') && (
          <div className="grid gap-2">
            <Label htmlFor="connection-text-model">Text model (optional)</Label>
            <Input
              id="connection-text-model"
              value={textModel}
              onChange={(event) => setTextModel(event.target.value)}
              placeholder={meta?.defaultTextModel ?? ''}
            />
          </div>
        )}

        {providers.error && (
          <Alert variant="destructive">
            <AlertDescription>{providers.error.message}</AlertDescription>
          </Alert>
        )}
        {create.error && (
          <Alert variant="destructive">
            <AlertDescription>{create.error.message}</AlertDescription>
          </Alert>
        )}
        {remove.error && (
          <Alert variant="destructive">
            <AlertDescription>{remove.error.message}</AlertDescription>
          </Alert>
        )}
        {notice && <p role="status" className="text-sm text-muted-foreground">{notice}</p>}

        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={!canSave || create.isPending}>
            {create.isPending ? 'Saving…' : editing ? 'Update connection' : 'Save connection'}
          </Button>
          {editing && (
            <Button type="button" variant="secondary" disabled={create.isPending} onClick={() => edit()}>
              Cancel edit
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
