# Design

## Public site design context

This record covers the Next.js public site in `apps/site`. The workspace also contains a separate React/Vite product app in `apps/web`. The approved marketing homepage sets the target for this design.

### Detected stack

| Area | Detected | Evidence |
| --- | --- | --- |
| Framework and version | Next.js 16.5.1, React 19.3.1, resolved in the workspace | [Site manifest](apps/site/package.json), [lockfile](pnpm-lock.yaml) |
| Router | App Router; static export with trailing slashes | [Root layout](apps/site/app/layout.tsx), [homepage](apps/site/app/page.tsx), [Next configuration](apps/site/next.config.mjs) |
| Language | TypeScript and TSX | [TypeScript configuration](apps/site/tsconfig.json), [homepage](apps/site/app/page.tsx) |
| Styling and tokens | Global CSS; shared tokens not detected | [Site stylesheet](apps/site/app/styles.css) |
| Component library | Not detected; native markup in `Home` and `Layout` | [Site manifest](apps/site/package.json), [homepage](apps/site/app/page.tsx), [root layout](apps/site/app/layout.tsx) |
| Animation | Motion library, authored animation, and reduced-motion branch not detected | [Site manifest](apps/site/package.json), [site stylesheet](apps/site/app/styles.css) |
| Icons and assets | Icon or asset imports not detected | [Homepage](apps/site/app/page.tsx), [root layout](apps/site/app/layout.tsx) |
| Fonts | System sans-serif stack | [Site stylesheet](apps/site/app/styles.css) |
| Data and state | Static copy and build-time web origin; client data, forms, and state not detected | [Homepage](apps/site/app/page.tsx) |
| Testing and visual checks | Type check and build present; browser tests and visual regression tooling not detected | [Site manifest](apps/site/package.json), [root manifest](package.json) |
| Accessibility tooling | Dedicated tooling not detected; native landmarks and link semantics present | [Site manifest](apps/site/package.json), [root layout](apps/site/app/layout.tsx), [homepage](apps/site/app/page.tsx) |

### Motion standards

Use these defaults when a surface calls for motion. The homepage can use CSS for the link press and reduced-motion behavior. Keep the conversation visible at first paint.

| Rule | Standard |
| --- | --- |
| Entrances and moves | Ease-out entrances; ease-in-out moves |
| Dropdowns and exits | 150–250 ms for dropdowns; exits 20% shorter than matching entrances |
| Lists and details | 30 ms row stagger; stagger settling details |
| Press, popovers, and moving knobs | Press scale 0.97; popovers start at 0.95; moving knobs stretch 12% in the direction of travel |
| Object movement and bounds | Use arcs for physical object movement and rubber-band feedback past bounds |
| Confirmation and help | Pulse once for success; help surfaces stay stable while open |
| Everyday controls | No bounce |
| Anchoring and shared elements | Enter from and exit to the trigger; reuse the same `layoutId` or platform equivalent |
| State transitions and reveals | Overlap old and new states; use masks for reveals and color transitions |
| Icons | Crossfade with slight blur |
| Reduced motion | Honor `prefers-reduced-motion`; preserve content and input feedback |

No existing public-site motion deviation was detected. The example conversation has no animated states.

## Public site design assessment

| Area | State | Evidence and gap |
| --- | --- | --- |
| Design tokens and theme | Missing | [Stylesheet](apps/site/app/styles.css) contains inline CSS values. Define roles for canvas, panel, text, border, accent, and focus when introducing the example. |
| Typography | Existing | [Stylesheet](apps/site/app/styles.css) uses system sans-serif and a fluid headline. The example needs legible speaker labels and message text. |
| Color and contrast | Partial | [Stylesheet](apps/site/app/styles.css) has a navy canvas, light text, and periwinkle accent. Contrast for links, focus, and transcript surfaces needs verification. |
| Spacing and layout | Partial | [Stylesheet](apps/site/app/styles.css) sets a bounded column and fluid vertical spacing. The example needs a responsive grid and mobile spacing. |
| Components | Partial | [Homepage](apps/site/app/page.tsx) has a native link and content markup. A labeled transcript is the new presentation pattern. |
| Component states | Partial | [Stylesheet](apps/site/app/styles.css) sets the link's default style. Add visible hover, focus, and pressed treatment. |
| Responsive behavior | Partial | [Stylesheet](apps/site/app/styles.css) uses fluid width and type. Browser behavior at 320 px and 1440 px remains to be verified. |
| Motion | Missing | [Stylesheet](apps/site/app/styles.css) and [site manifest](apps/site/package.json) show no authored motion. The static layout needs only optional link press feedback. |
| Content and microcopy | Partial | [Homepage](apps/site/app/page.tsx) and [layout](apps/site/app/layout.tsx) describe projects. Update both to the chatbot positioning. |
| Accessibility | Partial | [Homepage](apps/site/app/page.tsx) and [layout](apps/site/app/layout.tsx) include a main landmark, heading, link, and English document language. Check keyboard focus, reading order, contrast, and reflow. |
| Design documentation | Missing before this stage | The site had source styles and an approved [homepage spec](.harness/chatbot-marketing-homepage/context-spec.md). This record establishes its design baseline. |

## Public site improvement plan

| Priority | Step | Why and evidence | Verification |
| --- | --- | --- | --- |
| 1 | Align the hero, metadata, transcript, and account link | `Home` and `metadata` still communicate project management. | Inspect the first screen and document title for the chatbot promise, example label, and Sign in link. |
| 2 | Establish site-wide CSS roles for color, spacing, and focus | `apps/site/app/styles.css` has literal values and no authored focus treatment. | Confirm the page and transcript reuse the same roles. Check supported contrast and keyboard focus against each adjacent surface. |
| 3 | Make responsive and static rendering checks repeatable | The site manifest has a build and type check. Browser checks are not configured. | Check 320 px and 1440 px, keyboard and reduced motion, JavaScript disabled, and the exported HTML. |

## Chatbot marketing homepage

[Approved spec](.harness/chatbot-marketing-homepage/context-spec.md) · [Approval record](.harness/chatbot-marketing-homepage/approvals.md)

Workflow: none yet. Revision 2026-12-10. Requirements [REQ-1] through [REQ-4].

### Users and goal

First-time visitors should understand what the chatbot does and see a representative exchange. Returning visitors should find the existing account entry point. Success is observable when a visitor can identify the product, read who said what in the example, and discover where Sign in leads.

### Directions considered

| Direction | Gain | Loss | Who bears the cost | Fit |
| --- | --- | --- | --- | --- |
| Split hero and transcript, stacked on small screens | Both the product promise and the example appear together on desktop | Needs close control of line length and spacing | Implementer and QA | Proposed. Best fit for a product explained by one short exchange. |
| Single column at every width | Straight reading order and simple reflow | The example sits farther below the headline on desktop | Desktop visitors | Viable with a compact hero. |

### Proposed layout and copy

- Use a centered page shell with the AI Generator wordmark and one **Sign in** link in the header. Preserve the existing origin logic in `apps/site/app/page.tsx`.
- Start `main` with **A simple AI chatbot.** Follow with “Type a message and get a reply from a connected AI model.” Below, use “Planned connection options include a compatible custom AI API or a supported free-tier provider.”
- Put **Example conversation** in a second-level heading for a bordered transcript. Use speaker labels **You** and **AI Generator**. Sample prompt: “Can you write a quick thank-you note?” Sample reply: “Thanks for taking the time to help today. I appreciated your advice and the chance to talk.”
- Draw from the existing navy canvas and periwinkle accent. Use a lighter navy panel, distinct speaker labels, and left-aligned message text. Keep the system font. The transcript itself supplies the visual reference.
- Use “AI Generator | Simple AI chatbot” for the title and “See how AI Generator turns a message into a reply from a connected AI model.” for the description.

### States, responsiveness, and accessibility

- Below a proposed 56 rem breakpoint, stack the introduction above the transcript in document order. At 320 px use at least 16 px side gutters and allow long words to wrap. At wider widths, give each column enough space for the heading and message text without overflow.
- Sign in is the page's only tab stop. Give it a target at least 44 by 44 CSS pixels, a distinct hover state, and a visible focus outline with offset. Use 0.97 press scale when motion is allowed and a color or border change for reduced motion.
- Present the example as ordinary readable content with speaker names in text. Keep both messages visible immediately, including with JavaScript disabled or with the product app unavailable. Loading, empty, error, success, and disabled states do not apply to the static transcript.
- Use header and main landmarks, one H1, an H2 for the example, and a named native link. Verify at least 4.5:1 contrast for body text and 3:1 for focus indicators against adjacent colors. Preserve all content and reading order at narrow widths.

### Open decisions

| Decision | Impact | Blocks handoff | Proposed answer and consequence |
| --- | --- | --- | --- |
| Visual direction | 3/5 | No | Use the split hero with a stacked mobile layout. A single column would move the example lower on desktop. |
| Provider and setup ownership | 4/5 | No | Keep this copy generic until the integration is specified. Naming a provider or credential owner now would make an unsupported promise. |
| Brand name | 2/5 | No | Use the current AI Generator name. A rename affects the wordmark, example speaker label, and metadata. |

### Design acceptance checks

| Requirement | Check |
| --- | --- |
| [REQ-1] | The first screen names the chatbot and explains message-to-reply behavior. Copy and metadata describe planned provider options without promising free usage. |
| [REQ-2] | The example heading, two speaker labels, and two messages remain readable with JavaScript disabled, with no interactive composer or request to a provider. |
| [REQ-3] | Tab reaches Sign in with visible focus. Check the default dev and production destinations and the configured origin. Check document order and overflow at 320 px and 1440 px. |
| [REQ-4] | Start the site independently on port 3000, run root `pnpm check` and `pnpm build`, and inspect `apps/site/out/index.html` for the copy, example, and account link. |

These acceptance checks are pending implementation.

## Product app design context

This record also covers the signed-in product app in `apps/web` and its Hono backend in `apps/api`. It is a separate frontend from the Next.js site, and the public-site sections above are unchanged. Those sections document the front door; this section documents the internal marketing workspace where a team member turns a prompt into images, short video, or post copy through a connected AI provider.

The current product direction and the approved [chatbot homepage spec](.harness/chatbot-marketing-homepage/context-spec.md) disagree: the spec describes a simple chatbot, while the current direction is an internal AI content generator. That conflict is recorded as an open decision below rather than resolved here.

### Detected stack

| Area | Detected | Evidence |
| --- | --- | --- |
| Framework and version | React 19.3.1 with Vite 8.4.2, resolved in the workspace | [Web manifest](apps/web/package.json), [lockfile](pnpm-lock.yaml) |
| Router | TanStack Router 1.172.0, route tree defined in code | [Web entry](apps/web/src/main.tsx) |
| Language | TypeScript and TSX | [Web entry](apps/web/src/main.tsx), [web config](apps/web/vite.config.ts) |
| Styling and tokens | One global stylesheet with literal colors, spacing, and radius; no token layer and no utility framework | [Web stylesheet](apps/web/src/styles.css) |
| Component library | Not detected; native elements and inline components in the entry file | [Web entry](apps/web/src/main.tsx) |
| Animation | Not detected; no motion library, no authored transition, no reduced-motion branch | [Web stylesheet](apps/web/src/styles.css), [Web manifest](apps/web/package.json) |
| Icons and assets | Not detected | [Web entry](apps/web/src/main.tsx), [web shell](apps/web/index.html) |
| Fonts | System UI stack | [Web stylesheet](apps/web/src/styles.css) |
| Data and state | TanStack Query 5.108.7 for server state; local `useState`; better-auth React client | [Web entry](apps/web/src/main.tsx), [auth client](apps/web/src/lib/auth.ts) |
| API contract | Typed Hono client via `hc<AppType>` in a shared package | [Project fetchers](apps/web/src/fetchers/projects/index.ts), [client package](packages/api-client/src/index.ts) |
| Backend | Hono 4.13.24 on Node, Drizzle ORM 0.45.4 with PostgreSQL, better-auth 1.7.30 | [API manifest](apps/api/package.json), [API app](apps/api/src/app.ts), [API auth](apps/api/src/auth.ts), [schema](apps/api/src/db/schema.ts) |
| Testing and visual checks | Type check (`tsc --noEmit`) and Vite build; no browser or visual-regression tests | [Web manifest](apps/web/package.json), [root manifest](package.json) |
| Accessibility tooling | Not detected; native labels, landmarks, and `role="alert"`/`role="status"` are present | [Web entry](apps/web/src/main.tsx) |

Design implications: reuse the typed Hono client and the authenticated project scope; add a token layer before the workspace grows; there is no component library, so the generation UI needs a small set of primitives; the app has no motion or reduced-motion path yet; and the API has no generation, connector, worker, or storage seam.

### Product app design assessment

| Area | State | Evidence and gap |
| --- | --- | --- |
| Design tokens and theme | Missing | [Web stylesheet](apps/web/src/styles.css) uses literal values. Define canvas, panel, text, border, accent, and focus roles plus one spacing and radius scale. |
| Typography | Partial | [Web stylesheet](apps/web/src/styles.css) sets a system stack and one `h1` rule. Add a type scale for workspace headings, labels, metadata, and job status. |
| Color and contrast | Partial | A light canvas with a `#244ed1` action color. Verify button, link, alert, and focus contrast, and add a visible focus style. |
| Spacing and layout | Partial | A single `min(100% - 2rem, 42rem)` column. The workspace needs a dashboard shell, a results grid, and mobile spacing. |
| Components | Missing | [Web entry](apps/web/src/main.tsx) holds auth, navigation, and projects inline. Extract primitives before adding the generation surface. |
| Component states | Partial | Disabled and alert states exist; hover, focus-visible, pressed, loading skeleton, and empty states are missing. |
| Responsive behavior | Missing | No breakpoints beyond fluid type and a capped column. Define the workspace at 360 px, 768 px, and 1280 px. |
| Motion | Missing | No transitions and no `prefers-reduced-motion` branch. Apply the shared motion standards with a reduced-motion path. |
| Content and microcopy | Partial | Auth and project copy exists; generation, connector, and job copy do not. |
| Accessibility | Partial | Labels, `role="alert"`, and `role="status"` exist. Add `aria-live` for job progress, focus management, and media alt text. |
| Design documentation | Missing before this stage | This section establishes the product app baseline. The public site was documented separately above. |

### Product app improvement plan

| Priority | Step | Why and evidence | Verification |
| --- | --- | --- | --- |
| 1 | Add a CSS token layer and a focus treatment | [Web stylesheet](apps/web/src/styles.css) has literal values and no `:focus-visible`. | Apply roles to auth and the workspace; check contrast and visible focus on every control. |
| 2 | Extract shared primitives | [Web entry](apps/web/src/main.tsx) mixes auth, navigation, and data. | Move button, field, panel, tabs, and status into small components reused by both screens. |
| 3 | Add the async generation path in the API and a worker | [API app](apps/api/src/app.ts) exposes only health, auth, and projects. | Create a job, process it in a worker, and return status and a stored result. |
| 4 | Build the generation workspace | No generation surface exists. | Create a generation, watch queued, running, success, and failure, and reuse the result. |
| 5 | Add browser checks | No browser or visual tests exist. | Playwright covers sign-in, generate, and result rendering. |

## AI generation workspace

Spec: none yet. Workflow: none yet. Revision 2026-12-14. Requirement IDs will be assigned by the spec stage.

### Users and goal

Internal marketing team members who need on-brand images, short video, and post copy for campaigns. Success is observable when a signed-in member can enter a prompt, choose a connector and output type, generate one result, and reuse it in a post draft without leaving the workspace.

### Directions considered

| Direction | Gain | Loss | Who bears the cost | Fit |
| --- | --- | --- | --- | --- |
| Studio split: composer left, results and job status right | Prompt and result stay in one view; fast repeat generation | Needs a responsive collapse and careful line length | Implementer and QA | Proposed. Best fit for a one-person, high-volume workflow. |
| Stepped wizard: prompt, connector, review, generate | Clear order for first-time users | Slower for repeat use and more clicks | Repeat users | Viable as onboarding, not the default. |
| Job board of queued generations | Good for many concurrent long video jobs | Weak for authoring a single prompt | Solo marketer | Defer until volume justifies it. |

### Proposed direction

Use the studio split. The left column holds the connector, output-type tabs, prompt, and generate action; the right column holds the active job and a result gallery. Below 56 rem, stack the composer above the results in document order. Reuse the product app's navy-on-light palette, not the public site's dark canvas.

### Layout and components

- Shell: the existing `main` and `header` frame in [Web entry](apps/web/src/main.tsx) becomes an app shell with a project switcher and sign-out.
- Composer: `ConnectorSelect`, output-type tabs (`Image`, `Video`, `Text`), `PromptField` with a character count, and a primary `Generate` button. Reuse the project scope so every generation belongs to the signed-in member.
- Results: `JobStatus` (queued, running, succeeded, failed), `ResultGallery` with a 30 ms row stagger, and a `ResultDetail` panel with download, regenerate, and use-in-post actions.
- Post draft: a `PostComposer` that combines the generated asset with caption text and a platform label.
- New primitives that do not exist today: button variants, field, panel, tabs, status pill, and empty state.

### Content and microcopy

- Empty: "No generations yet. Describe the image or video you want and choose a connector."
- Loading: "Generating… this can take a moment for video." with an indeterminate progress state.
- Error: "The connector did not finish. Check the connector settings and try again." with a retry action.
- Success: one short confirmation, no repeat.
- Disabled: `Generate` is disabled until the prompt is non-empty and a connector is selected.

### States and responsive behavior

- States: default, hover, focus-visible, pressed (0.97), disabled, loading, empty, error, success.
- Widths: 360 px single column with 16 px gutters; 768 px stacked composer and results; 1280 px two columns. Touch targets at least 44 by 44 CSS pixels.
- Motion: ease-out entrances at 150-250 ms, 30 ms row stagger, one success pulse, exits 20% shorter. Under `prefers-reduced-motion`, keep status text and color feedback and remove scale, stagger, and pulse.

### Accessibility

- Keyboard path: connector, tabs, prompt, generate, then results. `aria-live="polite"` announces job status changes; failures use `role="alert"`.
- Media: generated images need author-supplied alt text before reuse; videos need captions or a transcript note where the connector provides one.
- Contrast: verify body text at 4.5:1 and focus indicators at 3:1 against adjacent surfaces.
- Known limit: connector latency is external; the UI must not block input while a job runs.

### Open questions

| Decision | Impact | Blocks handoff | Proposed answer and consequence |
| --- | --- | --- | --- |
| Product scope: the approved "simple chatbot" homepage, or this AI image/video content generator? | 5/5 | Yes | Confirm the real product; the public site spec and copy must return to spec if it is the generator. |
| Which AI provider(s) do the connectors wrap, and are they long-running for video? | 4/5 | Yes | Name the provider(s); async jobs and a worker are required regardless. |
| Connector credentials: one platform key or per-member keys? | 4/5 | Yes | Start with platform-level keys in server env; per-member keys need encrypted storage. |
| Where generated media is stored | 4/5 | No | Use an S3-compatible bucket; do not store large media in PostgreSQL. |
| Whether generations belong to a project or a global library | 3/5 | No | Scope to the existing project model first. |

### Design acceptance checks

| Check | Requirement |
| --- | --- |
| The workspace shows connector, type tabs, prompt, and a disabled Generate until input is valid. | Pending spec |
| Queued, running, success, and failure states are announced and visible; failure offers retry. | Pending spec |
| Results render at 360 px, 768 px, and 1280 px without horizontal scrolling. | Pending spec |
| Reduced motion removes scale, stagger, and pulse while keeping status text and color. | Pending spec |
| Keyboard reaches every control with a visible focus ring. | Pending spec |

These checks are pending a spec revision.
