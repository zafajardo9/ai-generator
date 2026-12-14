# Chatbot marketing homepage

Status: Draft for approval

## Goal and current behavior

Give a first-time visitor a clear understanding of the product in one visit. AI Generator is a simple chatbot where someone types a message and receives a reply from a connected AI model. The intended provider options are a compatible custom API or a supported free-tier API selected for the product.

- **Intake.** The user selected the marketing page as the first milestone and described the product as a chatbot with a custom or selected free AI API. No GitHub issue was supplied.
- **Current homepage.** `Home` describes AI projects and sends visitors to the existing sign-in route. The page metadata repeats the projects positioning. [Homepage](../../apps/site/app/page.tsx) · [Public layout](../../apps/site/app/layout.tsx)
- **Current app.** `SignIn` and `Dashboard` lead signed-in users to `Projects`. The Hono `app` exposes auth, health, and project routes. The current working tree has no chat UI or provider connection. [Web routes](../../apps/web/src/main.tsx) · [API routes](../../apps/api/src/app.ts)

## Scope and journeys

Update the public `/` route and its metadata. A visitor reads the product promise, sees an illustrative prompt and reply, and understands what connecting a provider will mean. A visitor can follow a clearly labeled **Sign in** link into the existing account flow. A returning user with a valid session follows the existing redirect to the dashboard.

The example and product messaging render without an account, API key, database, or running backend. If the app or backend is unavailable, the public page still explains the product and shows the example. The existing account flow handles sign-in and retry when service is restored.

Live chat, message history, provider onboarding, API credentials, account or dashboard changes, and production rollout are outside this milestone.

## Requirements and acceptance criteria

### [REQ-1] Present the chatbot clearly

- The first screen identifies the product as an AI chatbot and explains the type-a-message, get-a-reply interaction.
- The page describes a compatible custom AI API and a supported free-tier provider as intended options. Copy avoids naming an unselected provider, claiming universal compatibility, or promising free usage.
- The page title and description match the chatbot positioning. The public page has no project-management claims.

### [REQ-2] Show an illustrative conversation

- The homepage displays one visible sample prompt and one sample reply, with speaker labels and an explicit **Example conversation** label.
- The example remains readable with JavaScript disabled. It contains no message composer, send control, or live response request.

### [REQ-3] Preserve the account entry point

- A visible **Sign in** link resolves to `http://localhost:5173/auth/sign-in` in local development by default. A production static build uses `/auth/sign-in` by default and uses the configured web origin when `NEXT_PUBLIC_WEB_ORIGIN` is supplied.
- The link is keyboard reachable and has visible focus. The page uses a clear heading structure and remains readable at 320 px and 1440 px widths without horizontal scrolling.

### [REQ-4] Keep the public page independently buildable

- With workspace dependencies installed, `pnpm --filter @ai-generator/site dev` from the root serves the homepage at `http://localhost:3000/` with the web app and API stopped.
- From the root, `pnpm check` and `pnpm build` exit successfully. The static export contains `apps/site/out/index.html` with the product copy, example, and sign-in destination.

## Assumptions and open decisions

| Decision | Impact | Blocks approval | Default and consequence |
| --- | --- | --- | --- |
| Who configures the provider | 4/5 | No | Leave ownership open in copy. Operator setup and per-user setup would require different chat flows. |
| Which API or free tier to support | 4/5 | No | Defer to the chat integration milestone. An early commitment would constrain compatibility and could create inaccurate pricing claims. |
| What visitors can do today | 4/5 | No | Use an explicitly labeled static example and the existing sign-in destination. A live-chat CTA would promise an experience the current app cannot deliver. |
| Product name | 2/5 | No | Keep AI Generator as the working name. A different name would affect homepage copy and metadata. |

Use the existing Next.js static export and its independent build in `apps/site/next.config.mjs`. No new runtime dependency is required for the sample conversation.

## Draft review

The requirements cover positioning, preview, sign-in routing, responsive and keyboard access, and standalone operation. Source inspection established current behavior. Browser and build acceptance checks are pending implementation.
