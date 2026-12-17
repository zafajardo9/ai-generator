import { useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Navigate, useNavigate } from '@tanstack/react-router'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { auth } from '../../lib/auth'
import Connections from '../connections/Connections'

type SettingsTab = 'account' | 'security' | 'providers'

interface SessionUser {
  id: string
  name: string
  email: string
}

interface ActiveSession {
  id: string
  token: string
  createdAt: string | Date
  expiresAt: string | Date
  ipAddress?: string | null
  userAgent?: string | null
}

function formatDate(value: string | Date) {
  const date = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(date.getTime())) return 'Unknown'
  return date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

async function listSessions(): Promise<ActiveSession[]> {
  const result = await auth.listSessions()
  if (result.error) throw new Error(result.error.message || 'Could not load sessions.')
  return (result.data ?? []) as unknown as ActiveSession[]
}

export default function Settings({ initialTab = 'account' }: { initialTab?: SettingsTab }) {
  const session = auth.useSession()

  if (session.isPending) {
    return <p role="status" className="text-sm text-muted-foreground">Checking session…</p>
  }
  if (session.error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>Could not verify your session. Refresh to try again.</AlertDescription>
      </Alert>
    )
  }
  if (!session.data) return <Navigate to="/auth/sign-in" replace />

  return (
    <SettingsView
      key={session.data.user.id}
      user={session.data.user}
      currentSessionId={session.data.session.id}
      initialTab={initialTab}
      refetchSession={session.refetch}
    />
  )
}

function SettingsView({
  user,
  currentSessionId,
  initialTab,
  refetchSession,
}: {
  user: SessionUser
  currentSessionId: string
  initialTab: SettingsTab
  refetchSession: () => Promise<void>
}) {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your account, security, and AI providers.
        </p>
      </div>

      <Tabs defaultValue={initialTab} className="gap-6">
        <TabsList
          variant="line"
          className="!h-auto w-full flex-wrap justify-start gap-1 rounded-none border-b border-border bg-transparent p-0"
        >
          <TabsTrigger value="account" className="h-11 px-3 text-muted-foreground data-active:text-foreground">
            Account
          </TabsTrigger>
          <TabsTrigger value="security" className="h-11 px-3 text-muted-foreground data-active:text-foreground">
            Security
          </TabsTrigger>
          <TabsTrigger value="providers" className="h-11 px-3 text-muted-foreground data-active:text-foreground">
            AI providers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="grid gap-4">
          <AccountSection user={user} refetchSession={refetchSession} />
        </TabsContent>
        <TabsContent value="security" className="grid gap-4">
          <SecuritySection
            user={user}
            currentSessionId={currentSessionId}
            refetchSession={refetchSession}
          />
        </TabsContent>
        <TabsContent value="providers" className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>AI providers</CardTitle>
              <CardDescription>
                Connect the AI providers you use. Each connection belongs to your account and its key
                is encrypted at rest.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Connections />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function AccountSection({
  user,
  refetchSession,
}: {
  user: SessionUser
  refetchSession: () => Promise<void>
}) {
  const [name, setName] = useState(user.name)
  const [nameNotice, setNameNotice] = useState('')
  const [email, setEmail] = useState(user.email)
  const [emailNotice, setEmailNotice] = useState('')

  const updateName = useMutation({
    mutationFn: async (nextName: string) => {
      const result = await auth.updateUser({ name: nextName })
      if (result.error) throw new Error(result.error.message || 'Could not update your name.')
    },
    onSuccess: async () => {
      setNameNotice('Name updated.')
      setEmailNotice('')
      await refetchSession()
    },
    onMutate: () => {
      setNameNotice('')
    },
  })

  const updateEmail = useMutation({
    mutationFn: async (nextEmail: string) => {
      const result = await auth.changeEmail({ newEmail: nextEmail })
      if (result.error) throw new Error(result.error.message || 'Could not update your email.')
      const fresh = await auth.getSession()
      if (fresh.error) throw new Error(fresh.error.message || 'Could not verify the email change.')
      const current = fresh.data?.user.email?.toLowerCase()
      if (current !== nextEmail.toLowerCase()) {
        throw new Error('Email was not changed. It may already be in use.')
      }
      return nextEmail
    },
    onSuccess: async (nextEmail) => {
      setEmail(nextEmail)
      setEmailNotice('Email updated.')
      setNameNotice('')
      await refetchSession()
    },
    onMutate: () => {
      setEmailNotice('')
    },
  })

  function submitName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextName = name.trim()
    if (nextName) updateName.mutate(nextName)
  }

  function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextEmail = email.trim()
    if (nextEmail) updateEmail.mutate(nextEmail)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Account</CardTitle>
        <CardDescription>
          Update the name and email attached to your Forge account.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <form className="grid max-w-md gap-4" onSubmit={submitName}>
          <div className="grid gap-2">
            <Label htmlFor="account-name">Display name</Label>
            <Input
              id="account-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              maxLength={120}
              required
            />
          </div>
          {updateName.error && (
            <Alert variant="destructive">
              <AlertDescription>{updateName.error.message}</AlertDescription>
            </Alert>
          )}
          {nameNotice && <p role="status" className="text-sm text-muted-foreground">{nameNotice}</p>}
          <Button
            type="submit"
            className="justify-self-start"
            disabled={updateName.isPending || !name.trim() || name.trim() === user.name}
          >
            {updateName.isPending ? 'Saving…' : 'Save name'}
          </Button>
        </form>

        <Separator />

        <form className="grid max-w-md gap-4" onSubmit={submitEmail}>
          <div className="grid gap-2">
            <Label htmlFor="account-email">Email</Label>
            <Input
              id="account-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>
          {updateEmail.error && (
            <Alert variant="destructive">
              <AlertDescription>{updateEmail.error.message}</AlertDescription>
            </Alert>
          )}
          {emailNotice && <p role="status" className="text-sm text-muted-foreground">{emailNotice}</p>}
          <Button
            type="submit"
            className="justify-self-start"
            disabled={updateEmail.isPending || !email.trim() || email.trim().toLowerCase() === user.email.toLowerCase()}
          >
            {updateEmail.isPending ? 'Saving…' : 'Save email'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

function SecuritySection({
  user,
  currentSessionId,
  refetchSession,
}: {
  user: SessionUser
  currentSessionId: string
  refetchSession: () => Promise<void>
}) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [signOutOtherSessions, setSignOutOtherSessions] = useState(true)
  const [passwordError, setPasswordError] = useState('')
  const [securityNotice, setSecurityNotice] = useState('')

  const sessions = useQuery({
    queryKey: ['sessions', user.id],
    queryFn: listSessions,
  })

  const changePassword = useMutation({
    mutationFn: async (input: { currentPassword: string; newPassword: string; revokeOtherSessions: boolean }) => {
      const result = await auth.changePassword(input)
      if (result.error) throw new Error(result.error.message || 'Could not change your password.')
    },
    onSuccess: async () => {
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setPasswordError('')
      setSecurityNotice('Password changed.')
      await queryClient.invalidateQueries({ queryKey: ['sessions', user.id] })
      await refetchSession()
    },
    onMutate: () => {
      setSecurityNotice('')
    },
  })

  const revokeSession = useMutation({
    mutationFn: async (token: string) => {
      const result = await auth.revokeSession({ token })
      if (result.error) throw new Error(result.error.message || 'Could not revoke the session.')
    },
    onSuccess: async () => {
      setSecurityNotice('Session revoked.')
      await queryClient.invalidateQueries({ queryKey: ['sessions', user.id] })
      await refetchSession()
    },
  })

  const revokeOtherSessions = useMutation({
    mutationFn: async () => {
      const result = await auth.revokeOtherSessions()
      if (result.error) throw new Error(result.error.message || 'Could not sign out other sessions.')
    },
    onSuccess: async () => {
      setSecurityNotice('Other sessions signed out.')
      await queryClient.invalidateQueries({ queryKey: ['sessions', user.id] })
      await refetchSession()
    },
  })

  async function signOut() {
    await auth.signOut()
    queryClient.clear()
    await navigate({ to: '/auth/sign-in' })
  }

  function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPasswordError('')
    setSecurityNotice('')
    if (newPassword.length < 8) {
      setPasswordError('Use at least 8 characters for the new password.')
      return
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('The new passwords do not match.')
      return
    }
    changePassword.mutate({
      currentPassword,
      newPassword,
      revokeOtherSessions: signOutOtherSessions,
    })
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Change password</CardTitle>
          <CardDescription>Confirm your current password before setting a new one.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid max-w-md gap-4" onSubmit={submitPassword}>
            <div className="grid gap-2">
              <Label htmlFor="current-password">Current password</Label>
              <Input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-password">New password</Label>
              <Input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirm-password">Confirm new password</Label>
              <Input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="revoke-other-sessions"
                checked={signOutOtherSessions}
                onCheckedChange={(checked) => setSignOutOtherSessions(checked === true)}
              />
              <Label htmlFor="revoke-other-sessions">Sign out other sessions</Label>
            </div>
            {passwordError && (
              <Alert variant="destructive">
                <AlertDescription>{passwordError}</AlertDescription>
              </Alert>
            )}
            {changePassword.error && (
              <Alert variant="destructive">
                <AlertDescription>{changePassword.error.message}</AlertDescription>
              </Alert>
            )}
            {securityNotice && (
              <p role="status" className="text-sm text-muted-foreground">{securityNotice}</p>
            )}
            <Button type="submit" className="justify-self-start" disabled={changePassword.isPending}>
              {changePassword.isPending ? 'Saving…' : 'Change password'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active sessions</CardTitle>
          <CardDescription>Review the devices signed in to your account and sign out the ones you do not recognise.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {sessions.isPending && (
            <p role="status" className="text-sm text-muted-foreground">Loading sessions…</p>
          )}
          {sessions.error && (
            <Alert variant="destructive">
              <AlertDescription>{sessions.error.message}</AlertDescription>
            </Alert>
          )}
          {revokeSession.error && (
            <Alert variant="destructive">
              <AlertDescription>{revokeSession.error.message}</AlertDescription>
            </Alert>
          )}
          {revokeOtherSessions.error && (
            <Alert variant="destructive">
              <AlertDescription>{revokeOtherSessions.error.message}</AlertDescription>
            </Alert>
          )}

          {!!sessions.data?.length && (
            <ul className="grid gap-2">
              {sessions.data.map((item) => {
                const isCurrent = item.id === currentSessionId
                return (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3"
                  >
                    <div className="grid min-w-0 gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate text-sm font-medium">{item.userAgent || 'Unknown device'}</span>
                        {isCurrent && <Badge variant="secondary">This session</Badge>}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {item.ipAddress || 'Unknown IP'} · Started {formatDate(item.createdAt)} · Expires {formatDate(item.expiresAt)}
                      </span>
                    </div>
                    {!isCurrent && (
                      <Button
                        type="button"
                        variant="outline"
                        disabled={revokeSession.isPending}
                        onClick={() => revokeSession.mutate(item.token)}
                      >
                        Revoke
                      </Button>
                    )}
                  </li>
                )
              })}
            </ul>
          )}

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={revokeOtherSessions.isPending || (sessions.data?.length ?? 0) <= 1}
              onClick={() => revokeOtherSessions.mutate()}
            >
              {revokeOtherSessions.isPending ? 'Signing out…' : 'Sign out other sessions'}
            </Button>
            <Button type="button" variant="destructive" onClick={signOut}>
              Sign out
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
