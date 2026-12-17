import { useState, type FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider, useMutation, useQuery } from '@tanstack/react-query'
import {
  createRootRoute, createRoute, createRouter, Link, Navigate, Outlet, RouterProvider, useNavigate,
} from '@tanstack/react-router'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createProject, listProjects } from './fetchers/projects'
import { auth } from './lib/auth'
import Settings from './features/settings/Settings'
import Workspace from './features/generation/Workspace'
import './styles.css'

const queryClient = new QueryClient()

function SignIn() {
  const session = auth.useSession()
  const navigate = useNavigate()
  const [register, setRegister] = useState(false)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email'))
    const password = String(data.get('password'))

    setError('')
    setPending(true)
    try {
      const result = register
        ? await auth.signUp.email({ name: String(data.get('name')), email, password })
        : await auth.signIn.email({ email, password })
      if (result.error) {
        setError(result.error.message || 'Authentication failed.')
        return
      }
      await navigate({ to: '/workspace' })
    } catch {
      setError('Could not reach the sign-in service.')
    } finally {
      setPending(false)
    }
  }

  if (session.isPending) {
    return <p role="status" className="text-sm text-muted-foreground">Checking session…</p>
  }
  if (session.data) return <Navigate to="/workspace" replace />

  return (
    <section className="mx-auto w-full max-w-md">
      <Card>
        <CardHeader>
          <p className="text-sm font-semibold text-primary">Forge</p>
          <h1 className="text-2xl font-semibold tracking-tight">
            {register ? 'Create your account' : 'Sign in'}
          </h1>
          <CardDescription>
            {register
              ? 'Start generating campaign assets with your own AI connectors.'
              : 'Use your Forge email and password to continue.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={submit}>
            {register && (
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" autoComplete="name" required />
              </div>
            )}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete={register ? 'new-password' : 'current-password'}
                minLength={register ? 8 : undefined}
                required
              />
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" disabled={pending}>
              {register ? 'Create account' : 'Sign in'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={pending}
              onClick={() => {
                setRegister(!register)
                setError('')
              }}
            >
              {register ? 'Back to sign in' : 'Create an account'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  )
}

function Dashboard() {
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

  return <Projects key={session.data.user.id} userId={session.data.user.id} />
}

function Projects({ userId }: { userId: string }) {
  const queryKey = ['projects', userId]
  const projects = useQuery({ queryKey, queryFn: listProjects })
  const [name, setName] = useState('')
  const [signOutPending, setSignOutPending] = useState(false)
  const [signOutError, setSignOutError] = useState(false)
  const create = useMutation({
    mutationFn: createProject,
    onSuccess: async () => {
      setName('')
      await queryClient.invalidateQueries({ queryKey })
    },
  })

  async function signOut() {
    setSignOutPending(true)
    setSignOutError(false)
    try {
      const { error } = await auth.signOut()
      if (error) setSignOutError(true)
      else queryClient.clear()
    } catch {
      setSignOutError(true)
    } finally {
      setSignOutPending(false)
    }
  }

  return (
    <Card className="mx-auto w-full max-w-3xl">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <Button variant="secondary" type="button" onClick={signOut} disabled={signOutPending}>
            Sign out
          </Button>
        </div>
        <CardDescription>Group your campaigns and generated assets into projects.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {signOutError && (
          <Alert variant="destructive">
            <AlertDescription>Could not sign out. Try again.</AlertDescription>
          </Alert>
        )}
        <form
          className="grid max-w-md gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (name.trim()) create.mutate(name.trim())
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="project-name">Project name</Label>
            <Input
              id="project-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={120}
              required
              disabled={create.isPending}
            />
          </div>
          {create.error && (
            <Alert variant="destructive">
              <AlertDescription>{create.error.message}</AlertDescription>
            </Alert>
          )}
          <Button type="submit" className="justify-self-start" disabled={!name.trim() || create.isPending}>
            Create project
          </Button>
        </form>

        {projects.isPending && (
          <p role="status" className="text-sm text-muted-foreground">Loading projects…</p>
        )}
        {projects.error && (
          <Alert variant="destructive">
            <AlertDescription>{projects.error.message}</AlertDescription>
          </Alert>
        )}
        {projects.data?.length === 0 && (
          <p className="text-sm text-muted-foreground">No projects yet.</p>
        )}
        {!!projects.data?.length && (
          <ul className="grid gap-2">
            {projects.data.map((project) => (
              <li key={project.id} className="rounded-lg border border-border px-3 py-2 text-sm">
                {project.name}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

function Shell() {
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <span className="brand text-lg font-semibold tracking-tight">Forge</span>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-1">
          <Link
            to="/workspace"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-primary transition-colors hover:bg-muted aria-[current=page]:bg-secondary aria-[current=page]:text-foreground"
            activeProps={{ 'aria-current': 'page' }}
          >
            Studio
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-primary transition-colors hover:bg-muted aria-[current=page]:bg-secondary aria-[current=page]:text-foreground"
            activeProps={{ 'aria-current': 'page' }}
          >
            Projects
          </Link>
          <Link
            to="/settings"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-primary transition-colors hover:bg-muted aria-[current=page]:bg-secondary aria-[current=page]:text-foreground"
            activeProps={{ 'aria-current': 'page' }}
          >
            Settings
          </Link>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6">
        <Outlet />
      </main>
    </div>
  )
}

const root = createRootRoute({ component: Shell })
const routeTree = root.addChildren([
  createRoute({ getParentRoute: () => root, path: '/', component: () => <Navigate to="/workspace" replace /> }),
  createRoute({ getParentRoute: () => root, path: '/auth/sign-in', component: SignIn }),
  createRoute({ getParentRoute: () => root, path: '/workspace', component: Workspace }),
  createRoute({ getParentRoute: () => root, path: '/dashboard', component: Dashboard }),
  createRoute({ getParentRoute: () => root, path: '/settings', component: Settings }),
  createRoute({
    getParentRoute: () => root,
    path: '/connections',
    component: () => <Settings initialTab="providers" />,
  }),
])
const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>,
)
