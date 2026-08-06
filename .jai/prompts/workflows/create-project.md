---
id: workflow-create-project-v1
name: Create Project Workflow Prompt
version: 1.0.0
type: workflow
description: Reusable workflow prompt template for scaffolding a new project
variables:
  project_name: { type: string, required: true, description: "Name of target project" }
  target_archetype: { type: string, required: true, description: "Project archetype classification" }
---

# Workflow Prompt: Create Project

Operating in accordance with [`workflows/create-project.md`](../../workflows/create-project.md) and [`docs/architecture/project-generator.md`](../../docs/architecture/project-generator.md).

## Workflow Instructions

1. Execute Stage 1–2: Ingest concept, classify archetype (`{{target_archetype}}`), and discover functional/non-functional requirements.
2. Execute Stage 3–4: Select matching starter blueprint from [`templates/`](../../templates/), draft `docs/adr/` candidates, and define directory structure.
3. Execute Stage 5–6: Author `implementation_plan.md` and generate `task.md`.
4. Wait for Planning Approval Gate before executing file creation commands (`AGENTS.md` §4).
