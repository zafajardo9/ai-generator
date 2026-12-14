# AI generation workspace

Goal: internal marketing team members generate images, short video, and post copy through pluggable AI connectors, then reuse results in post drafts.

Stage: execute — implementation handoff complete; database-backed verification blocked.

Next action: start PostgreSQL, run `pnpm db:migrate`, then verify queued→running→succeeded, ownership, retry, and the browser checks. Approvals are recorded in [approvals.md](approvals.md).

- Spec: [context-spec.md](context-spec.md), SHA-256 `2e23a898dd9d719bf879b08b809296132be6871fc4f9de39b4e16310bb5c5bf9`.
- Workflow: [workflow.md](workflow.md), SHA-256 `5720261337f5742f39f270567d4b3f553e5f77bf64d9dc79ef8868d0740dc7ea`.
- Design: [AI generation workspace](../../DESIGN.md#ai-generation-workspace), SHA-256 `9dcf27c3c92206d7f3135ca3227ee6fa0ed730c7f15262340ffbc2dc69674d18`.

- The only approved spec is the [chatbot marketing homepage](../chatbot-marketing-homepage/context-spec.md). It targets a public "simple chatbot" homepage and excludes providers, credentials, and live generation, so it does not cover this feature.
- Product scope (recommended): the live product is the internal AI content generator; the public homepage "chatbot" copy is outdated and should return to spec after the internal tool ships.
- Providers (recommended): a provider-agnostic `GenerationConnector`; the first real connector is OpenAI-compatible for image and text, with video behind the same interface via a Replicate-class provider. Keys are platform-level in server env; a missing key fails with a clear configuration error.
- Architecture to build: `POST /api/generations` in Hono creates a `pg-boss` job; `apps/worker` processes it, writes media to object storage (Cloudflare R2), and the client polls or listens on SSE.
- Design bound when the workflow is written: [AI generation workspace](../../DESIGN.md#ai-generation-workspace).
- Existing seams: `AppType` in `apps/api/src/app.ts`, typed client in `packages/api-client/src/index.ts`, project scoping in `apps/api/src/projects/`, auth in `apps/api/src/auth.ts`.

## Trail

- [Spec](context-spec.md)
- [Workflow](workflow.md)
- [Approvals](approvals.md)
- [Execution evidence](execution.md)
- [Design: AI generation workspace](../../DESIGN.md#ai-generation-workspace)
- [Prior approved spec (different scope)](../chatbot-marketing-homepage/context-spec.md)
