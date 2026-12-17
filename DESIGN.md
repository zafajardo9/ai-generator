# Design

## Public site design context

Forge helps marketing teams turn prompts into campaign images, short videos and post copy. The public [Next.js homepage](apps/site/app/page.tsx) introduces these outputs and sends visitors to Studio through a single account link. This record supersedes the [retired chatbot proposal](.harness/chatbot-marketing-homepage/context.md).

### Forge homepage

Show the Forge wordmark, “Prompt in. Campaign out.”, one sentence about existing AI connectors, and the **Open Forge** link in that order. Use a single static column on a dark navy canvas, pale text and a light blue action. The [stylesheet](apps/site/app/styles.css) caps the column at 60rem and the heading at 14ch. Keep the first paint complete without animation.

### Acceptance checks

- Match the [metadata](apps/site/app/layout.tsx) title “Forge — AI marketing studio” and describe the same three outputs as the homepage.
- At 360, 768 and 1280 pixels, keep the heading readable and the action reachable by keyboard with visible focus and a target at least 44 pixels high.
- Build with NEXT_PUBLIC_WEB_ORIGIN set to the product origin. Verify Open Forge resolves to its /auth/sign-in route.

### Motion standards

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

## Product app design context

The signed-in Forge Studio runs in apps/web with a Hono API and a separate generation worker.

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
