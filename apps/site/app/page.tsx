import { Clapperboard, Image as ImageIcon, PenLine, Radar } from 'lucide-react'
import { Brace, FacetDome, FacetRidge } from '@/components/brand/facet-dome'
import { SiteHeader } from '@/components/site-header'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const webOrigin = process.env.NEXT_PUBLIC_WEB_ORIGIN
  || (process.env.NODE_ENV === 'development' ? 'http://localhost:5173' : '')
const signInUrl = `${webOrigin.replace(/\/$/, '')}/auth/sign-in`

const outputs = [
  {
    icon: ImageIcon,
    title: 'Campaign images',
    body: 'Describe the visual you need and get an image back from your image provider, ready to review in Studio.',
  },
  {
    icon: Clapperboard,
    title: 'Short video',
    body: 'Turn a prompt into a short clip for social posts and ads, through a video provider your workspace connects.',
  },
  {
    icon: PenLine,
    title: 'Post copy',
    body: 'Draft captions, headlines and announcements with the text model you already pay for.',
  },
]

const steps = [
  {
    title: 'Connect your AI provider',
    body: 'Paste an API key from OpenAI, Anthropic, DeepSeek or any OpenAI-compatible service.',
    time: 'About 2 minutes',
  },
  {
    title: 'Describe what you need',
    body: 'Choose image, video or text, then write the prompt the way you would brief a designer.',
    time: 'About a minute',
  },
  {
    title: 'Generate',
    body: 'Watch each request move from queued to ready. Failed requests say why and can be retried.',
    time: 'Seconds to a few minutes, depending on your provider',
  },
  {
    title: 'Review and use it',
    body: 'Open the result, save it, or copy the text into your post.',
    time: 'Whenever you are ready',
  },
]

const providers = [
  { name: 'OpenAI', makes: 'Images and text' },
  { name: 'Anthropic', makes: 'Text' },
  { name: 'DeepSeek', makes: 'Text' },
  { name: 'Any OpenAI-compatible service', makes: 'Images and text' },
  { name: 'Replicate', makes: 'Video, when your workspace enables it' },
]

const faqs = [
  {
    q: 'Do I need my own AI provider account?',
    a: 'Yes. Forge sends your prompts to the provider you connect, using your key, so you pay that provider directly for what you generate.',
  },
  {
    q: 'What does Forge cost?',
    a: "We haven't published pricing yet. Today, what you generate bills to your own AI provider account.",
  },
  {
    q: 'How are my API keys stored?',
    a: 'Keys are encrypted before they are saved. After you save a key, Forge never shows it again, and you can revoke the connection in Settings at any time.',
  },
  {
    q: 'How long does a generation take?',
    a: 'It depends on your provider and model. Text and images usually take seconds to a minute; short video can take several minutes. Studio shows each request as queued, running and ready.',
  },
  {
    q: 'Can I publish what I make?',
    a: "Check your AI provider's terms first. Some social platforms also ask you to label AI-generated content, so check their rules before you post.",
  },
]

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-background focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <SiteHeader signInUrl={signInUrl} />

      <main id="main">
        {/* §8.2 home hero: left-aligned copy, the cropped facet dome on the right. */}
        <section id="top" className="relative overflow-x-clip">
          <div className="container-fp grid items-center gap-10 pt-12 pb-16 md:pt-20 lg:min-h-[36rem] lg:grid-cols-12 lg:pb-24">
            <div className="min-w-0 lg:col-span-7">
              <h1 className="max-w-[14ch] type-display text-fp-navy">Prompt in. Campaign out.</h1>
              <p className="mt-6 max-w-measure type-lead text-muted-foreground">
                Generate campaign images, short video, and post copy through the AI connectors you already use.
                You bring the keys; Forge keeps the work in one place.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={signInUrl} className={buttonVariants()}>Open Forge</a>
                <a href="#how-it-works" className={cn(buttonVariants({ variant: 'link' }), 'px-0')}>See how it works</a>
              </div>
              <p className="mt-10 type-small text-muted-foreground">
                Bring your own AI keys <span aria-hidden="true">·</span> Keys encrypted at rest{' '}
                <span aria-hidden="true">·</span> Images, video and copy in one studio
              </p>
            </div>
            {/* Wider than its column; the section clips it at the viewport edge. */}
            <div className="-mr-24 min-w-0 sm:-mr-32 lg:col-span-5 lg:mr-0">
              <FacetDome className="ml-auto w-[36rem] max-w-none sm:w-[40rem] lg:ml-0 lg:w-[48rem]" />
            </div>
          </div>
        </section>

        {/* §8.3: a list with clear titles, not a grid of identical icon cards. */}
        <section id="what-you-can-make" className="border-t border-fp-line-soft py-16 md:py-24 lg:py-28">
          <div className="container-fp grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="type-h2 text-fp-navy">What you can make</h2>
              <p className="mt-4 max-w-measure type-body text-muted-foreground">
                One prompt box for the three things a campaign needs. Pick the output, pick the connection, and generate.
              </p>
            </div>
            <ul className="divide-y divide-border border-y border-border lg:col-span-8">
              {outputs.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-5 py-6">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="mt-1 size-6 shrink-0 text-fp-blue-deep" />
                  <div>
                    <h3 className="type-h3">{title}</h3>
                    <p className="mt-1 max-w-measure type-body text-muted-foreground">{body}</p>
                  </div>
                </li>
              ))}
              <li className="flex gap-5 py-6">
                <Radar aria-hidden="true" strokeWidth={1.5} className="mt-1 size-6 shrink-0 text-muted-foreground" />
                <div>
                  <h3 className="flex flex-wrap items-center gap-3 type-h3">
                    Competitor analysis
                    <span className="inline-flex items-center gap-1.5 rounded-4xl bg-fp-blue-50 px-3 py-0.5 type-small font-semibold text-fp-blue-deep">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-fp-blue-deep" />
                      Coming soon
                    </span>
                  </h3>
                  <p className="mt-1 max-w-measure type-body text-muted-foreground">
                    Keep notes on competitors and their creative next to your own campaigns.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* §8.4: numbered steps, horizontal on desktop and vertical on mobile, with durations. */}
        <section id="how-it-works" className="bg-muted py-16 md:py-24 lg:py-28">
          <div className="container-fp">
            <h2 className="type-h2 text-fp-navy">How it works</h2>
            <p className="mt-4 max-w-measure type-body text-muted-foreground">
              Four steps from an empty account to your first result. You only do the first one once.
            </p>
            <ol className="mt-12 grid gap-8 lg:grid-cols-4 lg:gap-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4 lg:flex-col lg:gap-3 lg:border-t-2 lg:border-fp-blue-deep lg:pt-5">
                  <span className="font-display type-h2 leading-none text-fp-blue-deep tabular-nums" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="type-h3">
                      <span className="sr-only">Step {index + 1}: </span>
                      {step.title}
                    </h3>
                    <p className="mt-2 type-body text-muted-foreground">{step.body}</p>
                    <p className="mt-3 type-small font-semibold text-foreground">
                      <span className="sr-only">Typical time: </span>
                      {step.time}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* The page's one featured panel, with the facet corner (§5.1) and the brace (§5.3). */}
        <section aria-labelledby="byok-title" className="py-16 md:py-24 lg:py-28">
          <div className="container-fp">
            <div className="fp-facet-corner grid gap-10 rounded-md border border-border bg-fp-blue-50 p-6 md:p-10 lg:grid-cols-2 lg:p-12">
              <div>
                <h2 id="byok-title" className="type-h2 text-fp-navy">Your keys, your providers</h2>
                <div className="mt-6">
                  <Brace term="Bring your own key (BYOK)">
                    You connect Forge to an AI provider with an API key from your own account. Prompts go to that
                    provider, and usage bills to your account with them.
                  </Brace>
                </div>
              </div>
              <div>
                <h3 className="type-h4">Connections you can use today</h3>
                <dl className="mt-4 divide-y divide-border border-y border-border">
                  {providers.map((provider) => (
                    <div key={provider.name} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
                      <dt className="font-semibold">{provider.name}</dt>
                      <dd className="text-muted-foreground sm:text-right">{provider.makes}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="border-t border-fp-line-soft py-16 md:py-24 lg:py-28">
          <div className="container-fp grid gap-10 lg:grid-cols-12">
            <h2 className="type-h2 text-fp-navy lg:col-span-4">Questions before you start</h2>
            <div className="divide-y divide-border border-y border-border lg:col-span-8">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 type-h4 [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className="type-h3 font-normal text-fp-blue-deep transition-transform duration-[var(--fp-dur-base)] ease-fp group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-measure pb-6 type-body text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Closing call to action and footer on Flag Navy, with the faceted ridge on top (§8.7). */}
      <div className="fp-on-dark">
        <FacetRidge />
        <section aria-labelledby="closing-title" className="bg-fp-navy py-16 text-center text-fp-surface md:py-24">
          <div className="container-fp">
            <h2 id="closing-title" className="mx-auto max-w-[30ch] type-h2 text-balance">
              Make your next campaign in Forge.
            </h2>
            <p className="mx-auto mt-4 max-w-measure type-lead text-fp-surface/85">
              Create an account, connect a provider, and generate your first image in a few minutes.
            </p>
            <a href={signInUrl} className={cn(buttonVariants({ variant: 'onDark' }), 'mt-8')}>
              Create an account
            </a>
          </div>
        </section>
        <footer className="border-t border-fp-surface/15 bg-fp-navy py-12 text-fp-surface">
          <div className="container-fp flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="font-display text-[1.625rem] font-semibold">Forge</p>
              <p className="mt-1 type-small text-fp-surface/80">AI marketing studio. A FilePino product.</p>
            </div>
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-1">
                {[
                  { href: '#what-you-can-make', label: 'What you can make' },
                  { href: '#how-it-works', label: 'How it works' },
                  { href: '#faq', label: 'FAQ' },
                  { href: signInUrl, label: 'Sign in' },
                ].map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="flex min-h-11 items-center type-body text-fp-surface underline-offset-[0.2em] hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="container-fp mt-8 type-small text-fp-surface/70">
            © {new Date().getFullYear()} FilePino
          </div>
        </footer>
      </div>
    </>
  )
}
