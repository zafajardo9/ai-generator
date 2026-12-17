# Implementation workflow for the AI generation workspace

Design binding revised for Forge on 2026-12-15. See [approval history](approvals.md).

- Spec: [context-spec.md](context-spec.md) at `.harness/ai-generation-workspace/context-spec.md`, SHA-256 `2e23a898dd9d719bf879b08b809296132be6871fc4f9de39b4e16310bb5c5bf9`. This workflow binds only after that spec revision is approved.
- Design: [AI generation workspace](../../DESIGN.md#ai-generation-workspace) at `DESIGN.md`, SHA-256 `e48af233ddbe4916b5073d1916816495860ff7ccda468763c320a008da000e77`.

Use the design's studio split: connector, type tabs, prompt, and generate in one column, the active job and result gallery in the other, stacked below 56 rem. Reuse the product app's navy-on-light palette and apply the shared motion standards with a reduced-motion path.

## Integration points

`app` in [app.ts](../../apps/api/src/app.ts) mounts route modules and exports `AppType`; [api-client](../../packages/api-client/src/index.ts) turns that into the typed client used by [project fetchers](../../apps/web/src/fetchers/projects/index.ts). Auth and sessions come from [auth.ts](../../apps/api/src/auth.ts). The Drizzle schema is [schema.ts](../../apps/api/src/db/schema.ts) with the connection in [db/index.ts](../../apps/api/src/db/index.ts). The signed-in surface is [main.tsx](../../apps/web/src/main.tsx) with [styles.css](../../apps/web/src/styles.css). Root scripts and [turbo.json](../../turbo.json) drive checks and builds. `apps/worker` and `deploy/railway.md` do not exist yet.

Risks: leaking results across owners, blocking the request on long video jobs, storing large media in Postgres, missing provider credentials crashing the API, and breaking the existing auth and project flows.

## Ordered implementation

| Step | Requirements | Component and planned change | Prerequisites |
| --- | --- | --- | --- |
| 1 | [REQ-2], [REQ-4] | Add a `generation` table to [schema.ts](../../apps/api/src/db/schema.ts) with `ownerId`, optional `projectId`, `type`, `connector`, `prompt`, `status`, `error`, `resultUrl`, `resultText`, `mimeType`, and timestamps plus owner and status indexes. Run `pnpm db:generate` to create the migration. | Approved workflow with matching spec and design fingerprints. |
| 2 | [REQ-3] | Add `GenerationConnector` types, a credential-free `mock` connector, an OpenAI-compatible image and text connector gated by `OPENAI_API_KEY`, and a video connector gated by its provider env. Build a registry that reports unconfigured connectors without throwing. | Step 1 schema types. |
| 3 | [REQ-1], [REQ-2], [REQ-4] | Add generation service and routes under `apps/api/src/generations/` for create, list, get, and retry, using Zod validation and session-scoped `ownerId`. Add a claim-and-process function using `FOR UPDATE SKIP LOCKED` and a storage adapter with an R2 implementation and an inline fallback. Mount routes in `app.ts`. | Steps 1–2. |
| 4 | [REQ-2], [REQ-7] | Add `apps/worker` with `src/index.ts` that loops `WORKER_POLL_MS`, claims and processes queued jobs through the shared processor, and shuts down cleanly. Add its manifest and scripts so Turbo builds and checks it. | Step 3 processor exported from the API package. |
| 5 | [REQ-5], [REQ-6] | Add generation fetchers and workspace components to `apps/web/src`, wire them into the router, and add token and state styles to [styles.css](../../apps/web/src/styles.css): connector select, type tabs, prompt, generate, `aria-live` status, result gallery, post draft, retry, and reduced-motion handling. | Steps 1–4 for a working API. |
| 6 | [REQ-7] | Add `deploy/railway.md` with services (site, web, api, worker, postgres), environment variables, and migrate-on-deploy. Extend `apps/api/.env.example` and add `apps/worker/.env.example`. | Steps 1–5. |
| 7 | [REQ-1]–[REQ-7] | Run the checks below, record evidence in `execution.md`, and fix failures within approved scope. | Steps 1–6. |

## Verification

Run from the root with Node.js 22 or later and pnpm 10.10.0. Install with `pnpm install --frozen-lockfile` when needed.

| Check | Requirements | Stage | Action and expected observation |
| --- | --- | --- | --- |
| V1 Type check | [REQ-1]–[REQ-7] | Execute and QA | `pnpm check` exits 0 across all packages. |
| V2 Build | [REQ-1]–[REQ-7] | Execute and QA | `pnpm build` exits 0 and produces `apps/web/dist`, `apps/site/out`, and `apps/api/dist`; the worker builds. |
| V3 Migration | [REQ-2], [REQ-4] | Execute and QA | `pnpm db:generate` writes a migration; `pnpm db:migrate` applies it to a clean PostgreSQL from [compose.yaml](../../deploy/compose.yaml) without error. |
| V4 Mock flow | [REQ-1], [REQ-2], [REQ-3], [REQ-5] | Execute and QA | With `OPENAI_API_KEY` unset, sign in, create an image, a video, and a text generation through the mock connector. Status moves queued → running → succeeded and the result renders. |
| V5 Ownership | [REQ-2], [REQ-4] | Execute and QA | A second account receives `404` for the first account's generation id and sees only its own list. |
| V6 Retry | [REQ-2] | Execute and QA | Force a connector failure, confirm `failed` with an error message, then retry and confirm it re-queues and completes. |
| V7 UI access | [REQ-5], [REQ-6] | Execute and QA | At 360 px, 768 px, and 1280 px the workspace does not scroll horizontally. Tab reaches every control with a visible focus ring. With reduced motion, status text and color remain and scale, stagger, and pulse are removed. |
| V8 Railway | [REQ-7] | Execute and QA | Each service starts from its documented command; `GET /api/health` returns `{ "status": "ok" }`; the worker logs claimed jobs. |

## Rollout and recovery

This is additive: one new table, new routes, a new worker, and a new workspace. There is no destructive migration. Roll back by stopping the worker and reverting the generation routes, table, and web workspace; the mock connector keeps local development working without provider credentials. No production data exists yet.

## Workflow review

Each requirement maps to an implementation step and at least one check. The bound design supplies the layout, states, responsive behavior, accessibility, microcopy, and motion. Provider, credential, storage, and queue choices are configuration decisions with recorded defaults. The approved workspace spec is unchanged.
