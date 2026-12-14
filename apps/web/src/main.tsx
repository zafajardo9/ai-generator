import { useState, type FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider, useMutation, useQuery } from '@tanstack/react-query'
import {
  createRootRoute, createRoute, createRouter, Link, Navigate, Outlet, RouterProvider, useNavigate,
} from '@tanstack/react-router'
import { createProject, listProjects } from './fetchers/projects'
import { auth } from './lib/auth'
import Connections from './features/connections/Connections'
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

  if (session.isPending) return <p role="status">Checking session…</p>
  if (session.data) return <Navigate to="/workspace" replace />

  return (
    <section className="auth">
      <h1>{register ? 'Create your account' : 'Sign in'}</h1>
      <form onSubmit={submit}>
        {register && <label>Name<input name="name" autoComplete="name" required /></label>}
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>
          Password
          <input name="password" type="password" autoComplete={register ? 'new-password' : 'current-password'}
            minLength={register ? 8 : undefined} required />
        </label>
        {error && <p role="alert">{error}</p>}
        <button disabled={pending}>{register ? 'Create account' : 'Sign in'}</button>
      </form>
      <button className="secondary" disabled={pending} onClick={() => {
        setRegister(!register)
        setError('')
      }}>{register ? 'Back to sign in' : 'Create an account'}</button>
    </section>
  )
}

function Dashboard() {
  const session = auth.useSession()

  if (session.isPending) return <p role="status">Checking session…</p>
  if (session.error) return <p role="alert">Could not verify your session. Refresh to try again.</p>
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
    <section>
      <div className="heading">
        <h1>Projects</h1>
        <button className="secondary" onClick={signOut} disabled={signOutPending}>Sign out</button>
      </div>
      {signOutError && <p role="alert">Could not sign out. Try again.</p>}
      <form onSubmit={(event) => {
        event.preventDefault()
        if (name.trim()) create.mutate(name.trim())
      }}>
        <label>Project name<input value={name} onChange={(event) => setName(event.target.value)}
          maxLength={120} required disabled={create.isPending} /></label>
        <button disabled={!name.trim() || create.isPending}>Create project</button>
        {create.error && <p role="alert">{create.error.message}</p>}
      </form>
      {projects.isPending && <p role="status">Loading projects…</p>}
      {projects.error && <p role="alert">{projects.error.message}</p>}
      {projects.data?.length === 0 && <p>No projects yet.</p>}
      {!!projects.data?.length && <ul>{projects.data.map((project) => (
        <li key={project.id}>{project.name}</li>
      ))}</ul>}
    </section>
  )
}

function Shell() {
  return (
    <main>
      <header>
        <span className="brand">Forge</span>
        <nav aria-label="Primary">
          <Link to="/workspace" activeProps={{ className: 'active' }}>Studio</Link>
          <Link to="/dashboard" activeProps={{ className: 'active' }}>Projects</Link>
          <Link to="/connections" activeProps={{ className: 'active' }}>Connections</Link>
        </nav>
      </header>
      <Outlet />
    </main>
  )
}

const root = createRootRoute({ component: Shell })
const routeTree = root.addChildren([
  createRoute({ getParentRoute: () => root, path: '/', component: () => <Navigate to="/workspace" replace /> }),
  createRoute({ getParentRoute: () => root, path: '/auth/sign-in', component: SignIn }),
  createRoute({ getParentRoute: () => root, path: '/workspace', component: Workspace }),
  createRoute({ getParentRoute: () => root, path: '/dashboard', component: Dashboard }),
  createRoute({ getParentRoute: () => root, path: '/connections', component: Connections }),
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
