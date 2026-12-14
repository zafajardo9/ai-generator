# Implementation workflow for the chatbot marketing homepage

Draft for approval.

- [Approved spec](context-spec.md) at `.harness/chatbot-marketing-homepage/context-spec.md` has SHA-256 `ABA179AB43D82ED30AFFE2506124D2AD14F3B9ECE9F24908F57B47E31B5945CD`. The current file matches the [approval record](approvals.md).
- [Bound homepage design](../../DESIGN.md#chatbot-marketing-homepage) at `DESIGN.md` has SHA-256 `4F286F5CEB568F9D5950B2123E3A678A2E1FCF3395F9AA77AF6314E48F65AC49`.

Use the design's proposed split layout for desktop and stack the introduction above the example on mobile. The navy and periwinkle palette, public copy, transcript, and account link follow the bound design.

## Integration points

`Home` renders the public route in [page.tsx](../../apps/site/app/page.tsx). `metadata` in [layout.tsx](../../apps/site/app/layout.tsx) controls the document title and description and imports [styles.css](../../apps/site/app/styles.css). The [Next.js config](../../apps/site/next.config.mjs) exports static HTML. `SignIn` in the [product app](../../apps/web/src/main.tsx) already accepts `/auth/sign-in` and hands an authenticated session to `/dashboard`. Existing root [scripts](../../package.json) and [Turbo tasks](../../turbo.json) cover build and checks.

The planned source changes are limited to the public homepage, its metadata, and stylesheet. The verification risks are implying that live chat or a free plan exists, overflowing at narrow widths, losing keyboard focus visibility, and breaking the sign-in destination when the site and app use different origins.

## Ordered implementation

| Step | Requirements | Component and planned change | Prerequisites |
| --- | --- | --- | --- |
| 1 | [REQ-1], [REQ-3] | In `Home`, add a header with the AI Generator wordmark and a native **Sign in** link. Preserve the existing `NEXT_PUBLIC_WEB_ORIGIN` handling and default paths. Put chatbot positioning and planned provider options in `main`. Update `metadata` to the bound title and description. | Approved workflow and matching spec and design fingerprints. |
| 2 | [REQ-2], [REQ-4] | In `Home`, render **Example conversation** with one prompt and one reply using the design's copy and visible speaker names. Render the transcript as static content without a provider request or client state. | Step 1 establishes page structure. |
| 3 | [REQ-1], [REQ-2], [REQ-3] | In `styles.css`, define the palette, panel, spacing, and focus roles used by the public page. Implement the proposed responsive layout, 16 px minimum narrow gutters, wrapping, link target size, focus and hover, and reduced-motion press feedback. | Steps 1–2 establish markup. |
| 4 | [REQ-1]–[REQ-4] | Run the standalone dev, browser, export, and workspace checks below. Capture observations against the actual revision and re-run checks affected by fixes. | Steps 1–3 and workspace dependencies installed. |

## Verification

Run commands from the root with Node.js 22 or later and pnpm 10.10.0. Install dependencies with `pnpm install --frozen-lockfile` when needed. For the default origin checks, use an environment with `NEXT_PUBLIC_WEB_ORIGIN` unset in the shell and absent from the site's environment files. Use a temporary shell override for the alternate origin check.

| Check | Requirements | Stage | Action and expected observation |
| --- | --- | --- | --- |
| V1 Standalone startup | [REQ-4] | Execute and QA | With the web app and API stopped, run `pnpm --filter @ai-generator/site dev`. Next.js reports readiness on port 3000. Loading `http://localhost:3000/` returns HTTP 200 and shows the homepage without database or provider credentials. |
| V2 Positioning and transcript | [REQ-1], [REQ-2] | Execute and QA | Open `/` and inspect the first screen, title, description and page copy. The page explains message-to-reply behavior and presents the two provider options as planned. Reload with JavaScript disabled. **Example conversation**, **You**, **AI Generator**, and both messages remain visible. Inspect markup and the network log for absence of a composer, send control, session fetch or provider request. |
| V3 Layout and input | [REQ-1], [REQ-2], [REQ-3] | Execute and QA | At 320 px the intro precedes the transcript, both fit without horizontal scrolling, and side gutters are at least 16 px. At 1440 px the intro and transcript sit side by side. Inspect landmarks, one H1, and the example H2. Tab to **Sign in** and confirm a visible focus outline, 44 × 44 CSS px minimum target, and Enter navigation. Check 4.5:1 body text and 3:1 focus contrast. Emulate reduced motion and confirm press feedback without a transform and the transcript remains visible. |
| V4 Local account target | [REQ-3] | Execute and QA | In the default dev environment, inspect the link and activate it. The destination is `http://localhost:5173/auth/sign-in`. For an existing app session, use the local stack and account setup in the [README](../../README.md) to verify the link still reaches the sign-in route and the existing session redirects to `/dashboard`. Record separately if the local auth prerequisites are unavailable. |
| V5 Workspace checks and default export | [REQ-1]–[REQ-4] | Execute and QA | Stop the standalone dev server. Run `pnpm check` and `pnpm build`. Both exit 0 and Turbo reports successful tasks. Inspect `apps/site/out/index.html` for the approved copy, both messages, and the default `href="/auth/sign-in"`. |
| V6 Configured export | [REQ-3], [REQ-4] | Execute and QA | In PowerShell, set `$env:NEXT_PUBLIC_WEB_ORIGIN = 'https://app.example.com/'` and run `pnpm build`. The exported anchor resolves to `https://app.example.com/auth/sign-in`, with one slash at the path boundary. Remove the temporary shell variable and rerun the default build to restore and verify the default export. |

The standalone dev and export checks exercise the public page independently of the existing auth stack. Rollback consists of reverting the scoped public site changes and rebuilding its static export. This work item has no data migration or production rollout.

## Workflow review

Each approved requirement has an implementation step and an observable check. The bound design covers the feature structure, copy, responsive behavior, interaction states, accessibility, and acceptance checks. Its proposed desktop split and mobile stack are the direction proposed for workflow approval. Provider choice and credential ownership remain open for the integration milestone. Workflow verification consisted of source and artifact inspection. Feature acceptance checks are pending execution.
