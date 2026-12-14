# Chatbot marketing homepage

Goal: Introduce AI Generator as a simple chatbot that will use a compatible custom AI API or supported free-tier provider.

Stage: Workflow approved against the verified spec and design. Execution requires a separate Harness invocation.

- Public entry points are `Home` in `apps/site/app/page.tsx` and `metadata` in `apps/site/app/layout.tsx`.
- The first milestone covers a marketing homepage, a labeled example conversation, and the existing `SignIn` route.
- Provider selection, who configures it, and live chat belong to the later chatbot milestone.
- Graph recall identified the homepage and sign-in symbols. The current source confirmed their behavior.

## Trail

- [Marketing homepage spec](context-spec.md)
- [Spec and workflow approvals](approvals.md)
- [Homepage design](../../DESIGN.md#chatbot-marketing-homepage)
- [Implementation workflow](workflow.md)
