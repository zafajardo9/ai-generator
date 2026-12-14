import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Navigate } from '@tanstack/react-router'
import { auth } from '../../lib/auth'
import { createConnection, deleteConnection, listConnections, listProviders } from './api'
import type { ProviderId } from './types'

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

  const meta = providers.data?.find((option) => option.id === provider)
  const selectable = (providers.data ?? []).filter((option) => option.id !== 'mock')

  const create = useMutation({
    mutationFn: () => createConnection({
      provider,
      label: label || undefined,
      apiKey: apiKey || undefined,
      baseUrl: baseUrl || undefined,
      imageModel: imageModel || undefined,
      textModel: textModel || undefined,
    }),
    onSuccess: async () => {
      setLabel('')
      setApiKey('')
      setBaseUrl('')
      setImageModel('')
      setTextModel('')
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

  if (session.isPending) return <p role="status">Checking session…</p>
  if (session.error) return <p role="alert">Could not verify your session. Refresh to try again.</p>
  if (!session.data) return <Navigate to="/auth/sign-in" replace />

  const requiresBaseUrl = provider === 'custom'
  const canSave = Boolean(meta)
    && (!meta?.requiresKey || apiKey.trim().length > 0)
    && (!requiresBaseUrl || baseUrl.trim().length > 0)

  return (
    <section className="connections">
      <div className="heading">
        <h1>Connections</h1>
      </div>
      <p className="lede">Add an AI provider with your own key. Keys are encrypted and never shown again.</p>

      {connections.isPending && <p role="status">Loading connections…</p>}
      {connections.error && <p role="alert">{connections.error.message}</p>}
      {connections.data?.length === 0 && (
        <p className="empty">No provider connections yet. The mock connector is always available for testing.</p>
      )}

      {!!connections.data?.length && (
        <ul className="connection-list">
          {connections.data.map((connection) => (
            <li key={connection.id} className="connection">
              <div className="connection-head">
                <strong>{connection.label}</strong>
                <span className="meta">{connection.provider}</span>
              </div>
              <p className="meta">
                {connection.hasKey ? 'Key saved' : 'No key'}
                {connection.baseUrl ? ` · ${connection.baseUrl}` : ''}
                {connection.textModel ? ` · text: ${connection.textModel}` : ''}
                {connection.imageModel ? ` · image: ${connection.imageModel}` : ''}
              </p>
              <div className="actions">
                <button
                  type="button"
                  className="secondary"
                  disabled={remove.isPending}
                  onClick={() => {
                    if (window.confirm('Remove this connection?')) remove.mutate(connection.id)
                  }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={(event) => { event.preventDefault(); if (canSave) create.mutate() }}>
        <label>
          Provider
          <select
            value={provider}
            onChange={(event) => {
              setProvider(event.target.value as ProviderId)
              setBaseUrl('')
              setImageModel('')
              setTextModel('')
            }}
          >
            {selectable.map((option) => (
              <option key={option.id} value={option.id}>{option.label}</option>
            ))}
          </select>
        </label>

        <label>
          Label (optional)
          <input
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            maxLength={80}
            placeholder={meta?.label ?? 'My provider'}
          />
        </label>

        {meta?.requiresKey && (
          <label>
            API key
            <input
              type="password"
              value={apiKey}
              onChange={(event) => setApiKey(event.target.value)}
              autoComplete="off"
              required
            />
          </label>
        )}

        <label>
          Base URL {requiresBaseUrl ? '' : '(optional)'}
          <input
            value={baseUrl}
            onChange={(event) => setBaseUrl(event.target.value)}
            placeholder={meta?.defaultBaseUrl || 'https://…'}
            required={requiresBaseUrl}
          />
        </label>

        {meta?.supports.includes('image') && (
          <label>
            Image model (optional)
            <input
              value={imageModel}
              onChange={(event) => setImageModel(event.target.value)}
              placeholder={meta?.defaultImageModel ?? ''}
            />
          </label>
        )}

        {meta?.supports.includes('text') && (
          <label>
            Text model (optional)
            <input
              value={textModel}
              onChange={(event) => setTextModel(event.target.value)}
              placeholder={meta?.defaultTextModel ?? ''}
            />
          </label>
        )}

        {providers.error && <p role="alert">{providers.error.message}</p>}
        {create.error && <p role="alert">{create.error.message}</p>}
        {remove.error && <p role="alert">{remove.error.message}</p>}
        {notice && <p role="status">{notice}</p>}

        <button type="submit" disabled={!canSave || create.isPending}>
          {create.isPending ? 'Saving…' : 'Save connection'}
        </button>
      </form>
    </section>
  )
}
