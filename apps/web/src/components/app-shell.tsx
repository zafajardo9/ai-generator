import { useState } from 'react'
import { Link, Outlet, useRouterState } from '@tanstack/react-router'
import { useQueryClient } from '@tanstack/react-query'
import {
  FolderKanban, ImageIcon, LogOut, Settings as SettingsIcon, Sparkles, Swords,
} from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem,
  SidebarProvider, SidebarRail, SidebarTrigger,
} from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import { auth } from '@/lib/auth'

type NavItem = {
  to: '/workspace' | '/dashboard' | '/assets' | '/competitors' | '/settings'
  label: string
  icon: typeof Sparkles
  badge?: string
}

const create: NavItem[] = [
  { to: '/workspace', label: 'Studio', icon: Sparkles },
  { to: '/dashboard', label: 'Projects', icon: FolderKanban },
  { to: '/assets', label: 'Assets', icon: ImageIcon },
]
const research: NavItem[] = [{ to: '/competitors', label: 'Competitors', icon: Swords, badge: 'Soon' }]
const account: NavItem[] = [{ to: '/settings', label: 'Settings', icon: SettingsIcon }]

function NavGroup({ label, items, pathname }: { label: string; items: NavItem[]; pathname: string }) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.to}>
              <SidebarMenuButton
                tooltip={item.label}
                isActive={pathname.startsWith(item.to)}
                render={<Link to={item.to} />}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
              {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

function UserFooter() {
  const session = auth.useSession()
  const queryClient = useQueryClient()
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)

  async function signOut() {
    setPending(true)
    setFailed(false)
    try {
      const { error } = await auth.signOut()
      if (error) setFailed(true)
      else queryClient.clear()
    } catch {
      setFailed(true)
    } finally {
      setPending(false)
    }
  }

  if (!session.data) return null
  return (
    <SidebarFooter className="gap-2">
      {failed && (
        <Alert variant="destructive">
          <AlertDescription>Could not sign out. Try again.</AlertDescription>
        </Alert>
      )}
      <p className="truncate px-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
        {session.data.user.email}
      </p>
      <Button variant="secondary" type="button" onClick={signOut} disabled={pending}>
        <LogOut />
        <span className="group-data-[collapsible=icon]:hidden">Sign out</span>
      </Button>
    </SidebarFooter>
  )
}

/** Signed-in layout: collapsible sidebar on desktop, sheet on mobile. Auth pages stay bare. */
export function AppShell() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  if (pathname.startsWith('/auth')) {
    return (
      <main className="mx-auto grid min-h-screen w-full max-w-6xl place-items-center px-4 py-12 sm:px-6">
        <Outlet />
      </main>
    )
  }

  return (
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <span className="px-2 text-lg font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
              Forge
            </span>
          </SidebarHeader>
          <SidebarContent>
            <NavGroup label="Create" items={create} pathname={pathname} />
            <NavGroup label="Research" items={research} pathname={pathname} />
            <NavGroup label="Account" items={account} pathname={pathname} />
          </SidebarContent>
          <UserFooter />
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <header className="flex h-14 items-center gap-2 border-b border-border px-4">
            <SidebarTrigger aria-label="Toggle navigation" />
          </header>
          <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
            <Outlet />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
