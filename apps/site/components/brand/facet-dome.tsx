import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/*
 * The page's single tricolor moment (DESIGN.md Part I §5.1): a salakot-style
 * dome of irregular flat facets with background-coloured gaps. Decorative only.
 * This is a brand motif, not the FilePino logo.
 */
const points = {
  A: [300, 18], B: [186, 112], C: [304, 152], D: [418, 100],
  E: [92, 234], F: [226, 252], G: [366, 274], H: [506, 214],
  I: [24, 402], J: [146, 402], K: [284, 402], L: [428, 402], M: [578, 402],
} as const

type Point = keyof typeof points
type Tone = 'red' | 'blue' | 'yellow' | 'blue-deep' | 'navy'

// Neighbouring facets never share a colour, and the pattern does not repeat.
const facets: Array<[Point, Point, Point, Tone, number, number]> = [
  ['A', 'B', 'C', 'red', -10, -18],
  ['A', 'C', 'D', 'yellow', 12, -20],
  ['B', 'E', 'F', 'blue', -18, -8],
  ['B', 'F', 'C', 'navy', -6, -12],
  ['C', 'F', 'G', 'red', 4, -10],
  ['C', 'G', 'D', 'blue', 14, -12],
  ['D', 'G', 'H', 'blue-deep', 20, -6],
  ['E', 'I', 'J', 'yellow', -22, 4],
  ['E', 'J', 'F', 'red', -12, 2],
  ['F', 'J', 'K', 'blue', -4, 6],
  ['F', 'K', 'G', 'yellow', 6, 4],
  ['G', 'K', 'L', 'blue-deep', 10, 8],
  ['G', 'L', 'H', 'red', 16, 2],
  ['H', 'L', 'M', 'blue', 22, 6],
]

export function FacetDome({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 420"
      aria-hidden="true"
      focusable="false"
      className={cn('block h-auto w-full', className)}
    >
      {facets.map(([a, b, c, tone, dx, dy], index) => (
        <polygon
          key={`${a}${b}${c}`}
          className="fp-facet"
          points={[points[a], points[b], points[c]].map((p) => p.join(',')).join(' ')}
          fill={`var(--fp-${tone})`}
          stroke="var(--background)"
          strokeWidth={4}
          strokeLinejoin="round"
          style={{
            '--i': index,
            '--fp-dx': `${dx}px`,
            '--fp-dy': `${dy}px`,
            '--fp-rot': `${index % 2 ? 4 : -4}deg`,
          } as CSSProperties}
        />
      ))}
    </svg>
  )
}

/** A shallow 3-facet ridge for the top edge of a Flag Navy band (§5.1). */
export function FacetRidge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn('block h-8 w-full md:h-12', className)}
    >
      <polygon points="0,48 0,30 380,6 760,36 1090,0 1440,28 1440,48" fill="var(--fp-navy)" />
    </svg>
  )
}

/**
 * The brace device (§5.3): a thin Deep Blue curly brace under a local or
 * technical term, with its meaning below.
 */
export function Brace({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="max-w-measure">
      <p className="type-h4 text-foreground">{term}</p>
      <svg
        viewBox="0 0 320 20"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className="my-1 block h-4 w-full max-w-80"
      >
        <path
          d="M2 2 Q2 10 20 10 L148 10 Q160 10 160 18 Q160 10 172 10 L300 10 Q318 10 318 2"
          fill="none"
          stroke="var(--fp-blue-deep)"
          strokeWidth={1.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <p className="type-body text-muted-foreground">{children}</p>
    </div>
  )
}
