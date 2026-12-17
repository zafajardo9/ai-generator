# Graph Report - ai-generator  (2026-12-16)

## Corpus Check
- 127 files · ~31,006 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .example 3, (none) 2, .conf 1)

## Summary
- 783 nodes · 1432 edges · 43 communities (37 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0621def7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api/package.json
- web/package.json
- src/projects/index.ts
- site/package.json
- Implementation workflow for the chatbot marketing homepage
- compilerOptions
- package.json
- postgres
- build
- api-client/package.json
- Chatbot marketing homepage
- Q: Home metadata chatbot marketing homepage REQ-3 static sign-in
- site/components.json
- pnpm-workspace.yaml
- convention-motion-standards.md
- Q: Next.js public homepage Home metadata NEXT_PUBLIC_WEB_ORIGIN auth sign-in dashboard chatbot
- Q: Home marketing homepage typography styles metadata and approved chatbot example conversation
- AI generation workspace
- Requirements and acceptance criteria
- connectors/index.ts
- generation/api.ts
- worker/package.json
- AI Generator
- web/components.json
- DESIGN.md
- connections/api.ts
- Settings.tsx
- AppType
- ai-generation-workspace/workflow.md
- page.tsx
- Execution record: AI generation workspace
- select.tsx
- Deploy on Railway
- Approvals
- devDependencies
- scripts
- deploy/playwright.config.ts
- @playwright/test
- studio.spec.ts
- Lessons
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `Workspace()` - 20 edges
2. `SecuritySection()` - 18 edges
3. `Projects()` - 16 edges
4. `Connections()` - 15 edges
5. `AccountSection()` - 15 edges
6. `SignIn()` - 15 edges
7. `Alert()` - 14 edges
8. `SettingsView()` - 14 edges
9. `GenerationConnector` - 13 edges
10. `AlertDescription()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `[REQ-3] Pluggable connectors` --references--> `GenerationConnector`  [INFERRED]
  .harness/ai-generation-workspace/context-spec.md → apps/api/src/generations/connectors/types.ts
- `Ordered implementation` --references--> `GenerationConnector`  [INFERRED]
  .harness/ai-generation-workspace/workflow.md → apps/api/src/generations/connectors/types.ts
- `Provider connections` --references--> `GenerationConnector`  [INFERRED]
  README.md → apps/api/src/generations/connectors/types.ts
- `Goal and current behavior` --references--> `AppType`  [INFERRED]
  .harness/ai-generation-workspace/context-spec.md → apps/api/src/app.ts
- `Integration points` --references--> `AppType`  [INFERRED]
  .harness/ai-generation-workspace/workflow.md → apps/api/src/app.ts

## Import Cycles
- None detected.

## Communities (43 total, 6 thin omitted)

### Community 0 - "api/package.json"
Cohesion: 0.05
Nodes (46): dependencies, aws4fetch@^1.0.20, better-auth@latest, dotenv@^17.2.0, drizzle-orm@^0.45.0, hono@^4.12.0, @hono/node-server@latest, @hono/zod-validator@latest (+38 more)

### Community 1 - "web/package.json"
Cohesion: 0.06
Nodes (47): dependencies, @base-ui/react@^1.9.0, better-auth@latest, class-variance-authority@^0.7.1, cn@^0.5.2, @fontsource-variable/geist@^5.3.1, @forge/api-client@workspace:*, lucide-react@^1.92.0 (+39 more)

### Community 2 - "src/projects/index.ts"
Cohesion: 0.06
Nodes (53): app, routes, auth, db, account, generation, project, providerConnection (+45 more)

### Community 3 - "site/package.json"
Cohesion: 0.07
Nodes (39): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @fontsource-variable/geist@^5.3.1, lucide-react@^1.92.0, next@^16.5.1, react@^19 (+31 more)

### Community 4 - "Implementation workflow for the chatbot marketing homepage"
Cohesion: 0.40
Nodes (5): Implementation workflow for the chatbot marketing homepage, Integration points, Ordered implementation, Verification, Workflow review

### Community 5 - "compilerOptions"
Cohesion: 0.05
Nodes (34): extends, include, compilerOptions, allowJs, baseUrl, incremental, isolatedModules, lib (+26 more)

### Community 6 - "package.json"
Cohesion: 0.22
Nodes (9): dependencies, serve@^14.2.8, engines, node, name, packageManager, private, type (+1 more)

### Community 7 - "postgres"
Cohesion: 0.12
Nodes (16): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, test, timeout, environment (+8 more)

### Community 8 - "build"
Cohesion: 0.12
Nodes (16): dependsOn, env, inputs, outputs, dependsOn, outputs, cache, passThroughEnv (+8 more)

### Community 9 - "api-client/package.json"
Cohesion: 0.18
Nodes (12): dependencies, @forge/api@workspace:*, hono@^4.12.0, devDependencies, exports, @forge/api, hono, name (+4 more)

### Community 10 - "Chatbot marketing homepage"
Cohesion: 0.22
Nodes (9): Assumptions and open decisions, Chatbot marketing homepage, Draft review, [REQ-1] Present the chatbot clearly, [REQ-2] Show an illustrative conversation, [REQ-3] Preserve the account entry point, [REQ-4] Keep the public page independently buildable, Requirements and acceptance criteria (+1 more)

### Community 11 - "Q: Home metadata chatbot marketing homepage REQ-3 static sign-in"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Home metadata chatbot marketing homepage REQ-3 static sign-in, Source Nodes

### Community 12 - "site/components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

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
Cohesion: 0.11
Nodes (19): Acceptance checks, Accessibility, AI generation workspace, Content and microcopy, Design, Design acceptance checks, Detected stack, Directions considered (+11 more)

### Community 19 - "Requirements and acceptance criteria"
Cohesion: 0.17
Nodes (12): AI generation workspace, Assumptions and open decisions, Draft review, [REQ-1] Create a generation, [REQ-2] Process asynchronously, [REQ-3] Pluggable connectors, [REQ-4] Store and serve media, [REQ-5] Workspace UI (+4 more)

### Community 20 - "connectors/index.ts"
Cohesion: 0.08
Nodes (38): createConnection(), deleteConnection(), getConnection(), listConnections(), publicFields, updateConnection(), connections, connectionId (+30 more)

### Community 21 - "generation/api.ts"
Cohesion: 0.29
Nodes (6): api, ConnectorInfo, Generation, GenerationStatus, GenerationType, apiOrigin

### Community 22 - "worker/package.json"
Cohesion: 0.12
Nodes (20): dependencies, dotenv@^17.2.0, @forge/api@workspace:*, devDependencies, tsx@^4.20.0, @types/node@^22, typescript@~5.9.3, dotenv (+12 more)

### Community 23 - "AI Generator"
Cohesion: 0.18
Nodes (11): Checks, Deployment, Develop locally, Forge, How a generation flows, Local tests, Provider connections, Requirements (+3 more)

### Community 24 - "web/components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 25 - "DESIGN.md"
Cohesion: 0.13
Nodes (7): metadata, nextConfig, Approvals, Spec approval, Workflow approval, globalDependencies, $schema

### Community 26 - "connections/api.ts"
Cohesion: 0.48
Nodes (5): api, CreateConnectionInput, Connection, ProviderId, ProviderInfo

### Community 27 - "Settings.tsx"
Cohesion: 0.06
Nodes (65): Alert(), AlertDescription(), alertVariants, Badge(), badgeVariants, Button(), buttonVariants, Card() (+57 more)

### Community 28 - "AppType"
Cohesion: 0.18
Nodes (10): AppType, AI generation workspace, Trail, Implementation workflow for the AI generation workspace, Integration points, Ordered implementation, Rollout and recovery, Verification (+2 more)

### Community 30 - "page.tsx"
Cohesion: 0.26
Nodes (7): Home(), Badge(), badgeVariants, Button(), buttonVariants, Chatbot marketing homepage, Trail

### Community 31 - "Execution record: AI generation workspace"
Cohesion: 0.17
Nodes (11): MediaStorage, Changes by requirement, Execution record: AI generation workspace, Forge verification, 2026-12-15, Implementation audit, 2026-12-15, Notes and deviations, Original handoff, Production rehearsal job evidence (+3 more)

### Community 32 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 33 - "Deploy on Railway"
Cohesion: 0.22
Nodes (9): Deploy on Railway, Environment, Health and verification, Hosts and cookies, Provisioning, Retention, Service commands, Worker (+1 more)

### Community 34 - "Approvals"
Cohesion: 0.50
Nodes (4): Approvals, Forge design binding, 2026-12-15, Spec approval, Workflow approval

### Community 35 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, tslib@^2.9.1, turbo@^2.5.0, @types/node@^22.20.7, typescript@~5.9.3, @types/node, typescript, tslib (+1 more)

### Community 36 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, check, db:generate, db:migrate, dev, dev:stream, test:deploy (+1 more)

### Community 38 - "deploy/playwright.config.ts"
Cohesion: 0.29
Nodes (4): backend, database, railway@3.22.1, railway

### Community 39 - "@playwright/test"
Cohesion: 0.33
Nodes (4): @playwright/test@^1.66.0, database, env, @playwright/test

### Community 41 - "Lessons"
Cohesion: 0.50
Nodes (3): Lessons, Lessons, Summary

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Work-memory lessons

**Preferred sources** — corroborated by past sessions; start here.
- `metadata` (3× useful, score=2.99947467) _(code changed — re-verify)_
- `Home()` (3× useful, score=2.99947467) _(code changed — re-verify)_
- `SignIn()` (2× useful, score=1.999657332) _(code changed — re-verify)_

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `site/package.json` to `DESIGN.md`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Workspace()` (e.g. with `listConnectors()` and `listGenerations()`) actually correct?**
  _`Workspace()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `api/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05319148936170213 - nodes in this community are weakly interconnected._
- **Why does `Design` connect `AI generation workspace` to `ai-generation-workspace/workflow.md`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Projects()` (e.g. with `createProject()` and `listProjects()`) actually correct?**
  _`Projects()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `tasks` connect `build` to `DESIGN.md`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._