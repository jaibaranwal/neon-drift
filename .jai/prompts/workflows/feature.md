---
id: workflow-feature-v1
name: Feature Improvement Workflow Prompt
version: 1.0.0
type: workflow
description: Reusable workflow prompt template for extending or improving an existing codebase
variables:
  feature_name: { type: string, required: true, description: "Feature name or improvement scope" }
---

# Workflow Prompt: Feature Improvement

Operating in accordance with [`workflows/improve-project.md`](../../workflows/improve-project.md).

## Workflow Instructions

1. Ingest feature request: `{{feature_name}}`.
2. Inspect existing codebase, subsystem boundaries, and memory context.
3. Draft `implementation_plan.md` listing affected components (`[MODIFY]`, `[NEW]`).
4. Execute atomic task units ($<100$ LOC changes), run tests after each edit, and pass through `Reviewer` role.
