import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const webOrigin = process.env.NEXT_PUBLIC_WEB_ORIGIN
  || (process.env.NODE_ENV === 'development' ? 'http://localhost:5173' : '')

export default function Home() {
  return (
    <main className="mx-auto w-[min(100%-3rem,60rem)] py-[clamp(4rem,12vh,9rem)]">
      <Badge
        variant="outline"
        className="brand h-auto w-fit rounded-full border-primary/30 bg-primary/10 px-3 py-1.5 text-base font-bold text-brand"
      >
        Forge
      </Badge>
      <h1 className="mt-12 mb-6 max-w-[14ch] text-[clamp(3rem,8vw,6.5rem)] leading-none tracking-[-0.06em]">
        Prompt in. Campaign out.
      </h1>
      <p className="max-w-[46rem] text-lg leading-relaxed">
        Generate campaign images, short video, and post copy through the AI connectors you already use.
      </p>
      <a
        href={`${webOrigin.replace(/\/$/, '')}/auth/sign-in`}
        className={cn(
          buttonVariants({ size: 'lg' }),
          'mt-4 min-h-11 rounded-lg px-5 py-3 text-base font-bold',
        )}
      >
        Open Forge
      </a>
    </main>
  )
}
