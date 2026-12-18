'use client'

import { useEffect, useState } from 'react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const nav = [
  { href: '#what-you-can-make', label: 'What you can make' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#faq', label: 'FAQ' },
]

// DESIGN.md Part I §8.1: white, sticky, 1px line once scrolled, one red primary.
export function SiteHeader({ signInUrl }: { signInUrl: string }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 4)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-background transition-colors duration-[var(--fp-dur-base)] ease-fp',
        scrolled ? 'border-border' : 'border-transparent',
      )}
    >
      <div className="container-fp flex h-16 items-center gap-6 md:h-20">
        <a href="#top" className="flex min-h-11 items-center font-display text-[1.625rem] font-semibold text-fp-navy">
          Forge
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center rounded-sm px-3 type-body text-foreground hover:text-fp-blue-deep hover:underline hover:underline-offset-[0.2em]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <a href={signInUrl} className="hidden min-h-11 items-center px-2 type-body text-fp-blue-deep underline-offset-[0.2em] hover:underline sm:flex">
            Sign in
          </a>
          <a href={signInUrl} className={buttonVariants({ size: 'sm' })}>
            Create an account
          </a>
        </div>
      </div>
    </header>
  )
}
