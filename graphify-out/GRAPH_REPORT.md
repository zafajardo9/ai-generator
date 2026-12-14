# Graph Report - ai-generator  (2026-12-14)

## Corpus Check
- 87 files · ~21,522 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: .example 3, (none) 1, .conf 1)

## Summary
- 538 nodes · 880 edges · 35 communities (32 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 39 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- api/package.json
- web/package.json
- src/projects/index.ts
- site/package.json
- Home
- compilerOptions
- package.json
- postgres
- build
- api-client/package.json
- Chatbot marketing homepage
- Q: Home metadata chatbot marketing homepage REQ-3 static sign-in
- worker.ts
- pnpm-workspace.yaml
- convention-motion-standards.md
- Q: Next.js public homepage Home metadata NEXT_PUBLIC_WEB_ORIGIN auth sign-in dashboard chatbot
- Q: Home marketing homepage typography styles metadata and approved chatbot example conversation
- AI generation workspace
- Requirements and acceptance criteria
- connectors/index.ts
- Workspace.tsx
- worker/package.json
- AI Generator
- dependencies
- DESIGN.md
- connections/api.ts
- main.tsx
- Projects
- ai-generation-workspace/workflow.md
- scripts
- Execution record: AI generation workspace
- storage/index.ts
- exports
- Approvals

## God Nodes (most connected - your core abstractions)
1. `GenerationConnector` - 14 edges
2. `providerMeta()` - 10 edges
3. `generations` - 10 edges
4. `Forge` - 10 edges
5. `AI generation workspace` - 10 edges
6. `env` - 9 edges
7. `drizzle-orm` - 9 edges
8. `compilerOptions` - 9 edges
9. `resolveConnector()` - 8 edges
10. `Workspace()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Integration points` --references--> `AppType`  [INFERRED]
  .harness/ai-generation-workspace/workflow.md → apps/api/src/app.ts
- `Provider connections` --references--> `GenerationConnector`  [INFERRED]
  README.md → apps/api/src/generations/connectors/types.ts
- `Project memory` --references--> `AppType`  [INFERRED]
  .harness/memory.md → apps/api/src/app.ts
- `Goal and current behavior` --references--> `SignIn()`  [INFERRED]
  .harness/ai-generation-workspace/context-spec.md → apps/web/src/main.tsx
- `Goal and current behavior` --references--> `SignIn()`  [INFERRED]
  .harness/chatbot-marketing-homepage/context-spec.md → apps/web/src/main.tsx

## Import Cycles
- None detected.

## Communities (35 total, 3 thin omitted)

### Community 0 - "api/package.json"
Cohesion: 0.18
Nodes (14): devDependencies, drizzle-kit@^0.31.0, tsup@^8.5.0, tsx@^4.20.0, @types/node@^22, @types/pg@^8, tsx, @types/node (+6 more)

### Community 1 - "web/package.json"
Cohesion: 0.09
Nodes (29): dependencies, better-auth@latest, @forge/api-client@workspace:*, react@^19, react-dom@^19, @tanstack/react-query@^5, @tanstack/react-router@^1, devDependencies (+21 more)

### Community 2 - "src/projects/index.ts"
Cohesion: 0.06
Nodes (55): zod@^4.0.0, app, routes, auth, createConnection(), deleteConnection(), getConnection(), listConnections() (+47 more)

### Community 3 - "site/package.json"
Cohesion: 0.12
Nodes (21): dependencies, next@^16.5.1, react@^19, react-dom@^19, devDependencies, @types/node@^22, @types/react@^19, @types/react-dom@^19 (+13 more)

### Community 4 - "Home"
Cohesion: 0.13
Nodes (14): Layout(), Home(), SignIn(), Detected stack, Chatbot marketing homepage, Trail, Implementation workflow for the chatbot marketing homepage, Integration points (+6 more)

### Community 5 - "compilerOptions"
Cohesion: 0.06
Nodes (27): extends, include, compilerOptions, allowJs, incremental, isolatedModules, lib, plugins (+19 more)

### Community 6 - "package.json"
Cohesion: 0.12
Nodes (18): dependencies, devDependencies, turbo@^2.5.0, typescript@~5.9.3, engines, node, typescript, name (+10 more)

### Community 7 - "postgres"
Cohesion: 0.12
Nodes (16): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, test, timeout, environment (+8 more)

### Community 8 - "build"
Cohesion: 0.12
Nodes (15): dependsOn, env, inputs, outputs, dependsOn, outputs, cache, passThroughEnv (+7 more)

### Community 9 - "api-client/package.json"
Cohesion: 0.18
Nodes (12): dependencies, @forge/api@workspace:*, hono@^4.12.0, devDependencies, exports, @forge/api, hono, name (+4 more)

### Community 10 - "Chatbot marketing homepage"
Cohesion: 0.22
Nodes (9): Assumptions and open decisions, Chatbot marketing homepage, Draft review, [REQ-1] Present the chatbot clearly, [REQ-2] Show an illustrative conversation, [REQ-3] Preserve the account entry point, [REQ-4] Keep the public page independently buildable, Requirements and acceptance criteria (+1 more)

### Community 11 - "Q: Home metadata chatbot marketing homepage REQ-3 static sign-in"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Home metadata chatbot marketing homepage REQ-3 static sign-in, Source Nodes

### Community 12 - "worker.ts"
Cohesion: 0.31
Nodes (5): claimQueuedGenerations(), runWorkerOnce(), delay(), runWorkerLoop(), controller

### Community 14 - "convention-motion-standards.md"
Cohesion: 0.29
Nodes (5): History, Links, Motion standards, Active, Brain

### Community 16 - "Q: Next.js public homepage Home metadata NEXT_PUBLIC_WEB_ORIGIN auth sign-in dashboard chatbot"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Next.js public homepage Home metadata NEXT_PUBLIC_WEB_ORIGIN auth sign-in dashboard chatbot, Source Nodes

### Community 17 - "Q: Home marketing homepage typography styles metadata and approved chatbot example conversation"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Home marketing homepage typography styles metadata and approved chatbot example conversation, Source Nodes

### Community 18 - "AI generation workspace"
Cohesion: 0.08
Nodes (26): Accessibility, AI generation workspace, Chatbot marketing homepage, Content and microcopy, Design, Design acceptance checks, Design acceptance checks, Detected stack (+18 more)

### Community 19 - "Requirements and acceptance criteria"
Cohesion: 0.18
Nodes (11): AI generation workspace, Assumptions and open decisions, Draft review, [REQ-1] Create a generation, [REQ-2] Process asynchronously, [REQ-4] Store and serve media, [REQ-5] Workspace UI, [REQ-6] Accessibility and motion (+3 more)

### Community 20 - "connectors/index.ts"
Cohesion: 0.09
Nodes (27): AnthropicOptions, entities, escapeXml(), mockConnector, placeholderSvg(), wrap(), createOpenAICompatibleConnector(), jsonOrThrow() (+19 more)

### Community 21 - "Workspace.tsx"
Cohesion: 0.19
Nodes (14): api, createGeneration(), listConnectors(), listGenerations(), retryGeneration(), ConnectorInfo, Generation, GenerationStatus (+6 more)

### Community 22 - "worker/package.json"
Cohesion: 0.12
Nodes (20): dependencies, dotenv@^17.2.0, @forge/api@workspace:*, devDependencies, tsx@^4.20.0, @types/node@^22, typescript@~5.9.3, dotenv (+12 more)

### Community 23 - "AI Generator"
Cohesion: 0.12
Nodes (15): Deploy on Railway, Environment, Health and verification, Hosts and cookies, Worker, Checks, Deployment, Develop locally (+7 more)

### Community 24 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, better-auth@latest, dotenv@^17.2.0, drizzle-orm@^0.45.0, hono@^4.12.0, @hono/node-server@latest, @hono/zod-validator@latest, pg@^8.16.0 (+5 more)

### Community 25 - "DESIGN.md"
Cohesion: 0.28
Nodes (4): metadata, Approvals, Spec approval, Workflow approval

### Community 26 - "connections/api.ts"
Cohesion: 0.33
Nodes (10): api, createConnection(), CreateConnectionInput, deleteConnection(), listConnections(), listProviders(), Connections(), Connection (+2 more)

### Community 27 - "main.tsx"
Cohesion: 0.15
Nodes (8): queryClient, root, router, routeTree, @tanstack/react-router, Register, @tanstack/react-query, @tanstack/react-router

### Community 28 - "Projects"
Cohesion: 0.24
Nodes (9): AppType, createProject(), listProjects(), Dashboard(), Projects(), AI generation workspace, Goal and current behavior, Trail (+1 more)

### Community 30 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, check, db:generate, db:migrate, dev, start

### Community 31 - "Execution record: AI generation workspace"
Cohesion: 0.29
Nodes (6): MediaStorage, Changes by requirement, Execution record: AI generation workspace, Notes and deviations, QA handoff, Verification

### Community 32 - "storage/index.ts"
Cohesion: 0.40
Nodes (4): aws4fetch@^1.0.20, getStorage(), inlineStorage(), aws4fetch

### Community 33 - "exports"
Cohesion: 0.33
Nodes (6): exports, ./routes, ./worker, types, default, types

### Community 34 - "Approvals"
Cohesion: 0.50
Nodes (3): Approvals, Spec approval, Workflow approval

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Work-memory lessons

**Preferred sources** — corroborated by past sessions; start here.
- `metadata` (3× useful, score=2.99947467) _(code changed — re-verify)_
- `Home()` (3× useful, score=2.99947467) _(code changed — re-verify)_
- `SignIn()` (2× useful, score=1.999657332) _(code changed — re-verify)_

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Design` connect `AI generation workspace` to `DESIGN.md`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `GenerationConnector` (e.g. with `AI generation workspace` and `[REQ-3] Pluggable connectors`) actually correct?**
  _`GenerationConnector` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08602150537634409 - nodes in this community are weakly interconnected._
- **Should `src/projects/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.061668289516390785 - nodes in this community are weakly interconnected._
- **Should `site/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11688311688311688 - nodes in this community are weakly interconnected._
- **Should `Home` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._