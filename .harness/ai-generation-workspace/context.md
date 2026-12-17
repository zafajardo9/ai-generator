# AI generation workspace

Goal: internal marketing team members generate images, short video, and post copy through pluggable AI connectors, then reuse results in post drafts.

Stage: Local PostgreSQL and browser verification complete. Live video, storage and Railway checks remain. See [approval history](approvals.md).

- Spec: [context-spec.md](context-spec.md), SHA-256 `2e23a898dd9d719bf879b08b809296132be6871fc4f9de39b4e16310bb5c5bf9`.
- Workflow: [workflow.md](workflow.md), SHA-256 `55b330d9a5085bf9cd63b141c3da68eba03ce85f45c9fe4c5f85a3154138e0b3`.
- Design: [AI generation workspace](../../DESIGN.md#ai-generation-workspace), SHA-256 `e48af233ddbe4916b5073d1916816495860ff7ccda468763c320a008da000e77`.

- Forge Studio uses per-account provider connections and optional shared Replicate video. The worker claims PostgreSQL rows and the client polls for results.
- Design bound when the workflow is written: [AI generation workspace](../../DESIGN.md#ai-generation-workspace).
- Existing seams: `AppType` in `apps/api/src/app.ts`, typed client in `packages/api-client/src/index.ts`, project scoping in `apps/api/src/projects/`, auth in `apps/api/src/auth.ts`.

## Trail

- [Spec](context-spec.md)
- [Workflow](workflow.md)
- [Approvals](approvals.md)
- [Execution evidence](execution.md)
- [Design: AI generation workspace](../../DESIGN.md#ai-generation-workspace)
- [Retired homepage proposal](../chatbot-marketing-homepage/context-spec.md)
