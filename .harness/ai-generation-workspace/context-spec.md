# AI generation workspace

Status: Draft for approval
Revision: 2026-12-14

## Goal and current behavior

Internal marketing team members need to produce campaign images, short video, and post copy from one workspace, using AI the team already has or can configure. Today the signed-in app (`apps/web`) only lists projects, and the Hono API (`apps/api`) exposes health, auth, and projects. There is no generation, connector, worker, or media storage.

- Intake: the user described an internal digital-marketing AI tool that generates images and video through different connectors and helps produce postings, to be hosted on Railway in the coming days.
- Current app: `SignIn`, `Dashboard`, and `Projects` in [web entry](../../apps/web/src/main.tsx). `app` in [API app](../../apps/api/src/app.ts). Auth in [API auth](../../apps/api/src/auth.ts). `AppType` is exported from [API app](../../apps/api/src/app.ts) and consumed by the typed client in [api-client](../../packages/api-client/src/index.ts).

## Scope and journeys

A signed-in member opens the workspace, chooses a connector and output type, enters a prompt, starts a generation, watches queued, running, succeeded, or failed, and reuses the result in a post draft. Failures are retryable.

In scope: generation create, status, list, and retry; a Postgres-backed worker; a connector interface with a mock connector and an OpenAI-compatible image and text connector; an optional video connector behind the same interface; object storage for media with an inline fallback; the workspace UI; Railway deployment notes.

Out of scope: billing, per-member provider keys, public homepage copy, roles and teams, scheduling, analytics.

## Requirements and acceptance criteria

### [REQ-1] Create a generation

- `POST /api/generations` accepts `{ type: 'image' | 'video' | 'text', connector: string, prompt: string, projectId?: uuid }`, validates with Zod, requires a session, sets `ownerId`, inserts a `generation` row with status `queued`, and returns `201` with the row.
- Invalid input returns `400`; an unauthenticated request returns `401`.

### [REQ-2] Process asynchronously

- A worker claims queued rows with `FOR UPDATE SKIP LOCKED`, sets `running`, calls the connector, then sets `succeeded` with a result or `failed` with an error message.
- `POST /api/generations/:id/retry` re-queues a failed generation owned by the caller.
- `GET /api/generations` and `GET /api/generations/:id` return only the caller's rows.

### [REQ-3] Pluggable connectors

- One `GenerationConnector` interface with `id`, `label`, `supports`, and `generate`.
- The mock connector always exists and needs no credentials, so the feature works locally and in CI.
- The OpenAI-compatible connector registers when `OPENAI_API_KEY` is set and produces images and text; a video connector registers only when its provider environment is set.
- A missing or unconfigured connector returns a clear `400` or `409`, not a crash.

### [REQ-4] Store and serve media

- When object storage is configured, media is uploaded and the row stores a URL or key; otherwise the mock stores a data URL.
- Only the owner can read a generation result.

### [REQ-5] Workspace UI

- The signed-in app shows connector select, type tabs, prompt, generate, live status (`aria-live="polite"`), a result gallery, and a post draft that combines the asset with caption text.
- Empty, loading, error, success, disabled, and retry states are visible.

### [REQ-6] Accessibility and motion

- Keyboard order, visible focus, contrast, alt text for images, and a captions note for video.
- Motion follows [the project motion standards](../../DESIGN.md#motion-standards); `prefers-reduced-motion` keeps status text and color and removes scale, stagger, and pulse.

### [REQ-7] Deploy on Railway

- `apps/worker` runs as its own service; `apps/api` serves HTTP; `apps/web` and `apps/site` are static.
- `/api/health` stays available; `pnpm db:migrate` runs on deploy.
- Document services and environment in `deploy/railway.md`.

## Assumptions and open decisions

| Decision | Impact | Blocks approval | Default and consequence |
| --- | --- | --- | --- |
| Product scope | 5/5 | No | The internal generator is the live product; the public homepage returns to spec later. |
| Providers | 4/5 | No | Mock plus OpenAI-compatible now; video behind the interface when configured. |
| Credentials | 4/5 | No | Platform-level environment keys now. |
| Storage | 4/5 | No | R2 when configured; inline data URL fallback for the mock. |
| Queue | 3/5 | No | Database claim loop now; move to `pg-boss` if retries or cron are needed. |

Use existing patterns: Hono route modules under `apps/api/src`, the Drizzle schema in `apps/api/src/db/schema.ts`, the typed client in `packages/api-client`, and TanStack Query with Router in `apps/web`.

## Draft review

The requirements cover creation, async processing, connector pluggability, storage, the workspace surface, accessibility and motion, and Railway delivery. Provider choice, credentials, and storage remain configuration decisions with recorded defaults. Implementation and browser checks are pending execution.
