# Workflow Playbook: Create Project

> **Playbook for scaffolding and initializing a new project from scratch.**
> Operates in accordance with the [Project Generator Architecture](../docs/architecture/project-generator.md).

---

## Purpose

Establishes a deterministic, production-ready project setup following JAI AI OS standards, transforming a user concept into an execution plan, scaffolded repository layout, linting, test configuration, version control, and baseline documentation from day zero.

---

## Operating Parameters

- **Category**: `new-project`
- **Pipeline Specification**: [`docs/architecture/project-generator.md`](../docs/architecture/project-generator.md)
- **Roles Activated**: `Project Manager` → `Technical Researcher` → `Software Architect` → `Planner` → Stack Engineers → `Reviewer`
- **Bound Skills**: [`planning`](../skills/planning/SKILL.md), [`architecture`](../skills/architecture/SKILL.md), [`git-operations`](../skills/git-operations/SKILL.md)
- **Planning Required**: ✅ Always
- **Human Approval Required**: ✅ Mandatory at Planning Gate & Scaffolding Execution Gate

---

## Prerequisites

1. Product concept, prompt, or user brief.
2. Target workspace directory path.
3. Access to [`templates/`](../templates/) starter blueprints and [`skills/`](../skills/).

---

## Execution Phases

```mermaid
graph TD
    A[Phase 1: Idea Analysis & Requirements Discovery] --> B[Phase 2: Research & Architecture Selection]
    B --> C[Phase 3: Implementation Planning & Task Generation]
    C --> D[Phase 4: Role & Skill Assignment]
    D --> E[Phase 5: Scaffolding & Verification]
```

### Phase 1: Idea Analysis & Requirements Discovery (Pipeline Stages 1–2)

- **Active Role**: `Project Manager`
- Bind [`skills/planning`](../skills/planning/SKILL.md).
- Classify project type (`frontend-spa`, `backend-api`, `fullstack-app`, `cli-tool`, `ai-agent-mcp`, `mobile-app`).
- Document functional and non-functional requirements, technical assumptions, and initial risks.

### Phase 2: Research & Architecture Selection (Pipeline Stages 3–4)

- **Active Roles**: `Technical Researcher` → `Software Architect`
- Bind [`skills/architecture`](../skills/architecture/SKILL.md).
- Evaluate existing repository memory vs external technical spike requirements.
- Select target technology stack, template blueprint from [`templates/`](../templates/), and draft structural ADRs in `docs/adr/`.

### Phase 3: Implementation Planning & Task Generation (Pipeline Stages 5–6)

- **Active Role**: `Planner`
- Bind [`skills/planning`](../skills/planning/SKILL.md).
- Draft `implementation_plan.md` outlining project milestones, component file diffs (`[NEW]`, `[MODIFY]`), and automated verification commands.
- Decompose project into atomic task units ($<100$ LOC) and output initial `task.md`.
- **Human Approval Gate**: Present plan to human operator and wait for explicit approval (`AGENTS.md` §4).

### Phase 4: Role & Skill Assignment (Pipeline Stages 7–9)

- **Active Role**: Orchestrator
- Map generated tasks to repository AI Roles ([`.agents/`](../.agents/)) and bound skills ([`skills/`](../skills/)).
- Route sub-task execution to corresponding workflows (`create-project.md`, `improve-project.md`).

### Phase 5: Scaffolding & Verification (Pipeline Stage 10)

- **Active Roles**: Stack Engineers → `Reviewer`
- Bind [`skills/git-operations`](../skills/git-operations/SKILL.md) & [`skills/code-review`](../skills/code-review/SKILL.md).
- Scaffold directory layout, `.gitignore`, build config, environment templates, and linters per [`rules/engineering.md`](../rules/engineering.md).
- Execute baseline build and test commands (e.g., `npm run build`, `pytest`).
- Make atomic initial commit following Conventional Commits (`feat: initial project scaffold`).

---

## Done-When Criteria

- [ ] Project builds cleanly with zero linter or compiler errors.
- [ ] Baseline test suite passes 100% green.
- [ ] `.gitignore`, `README.md`, and `.jai/memory.md` present and configured.
- [ ] Baseline Conventional Commit created on active feature branch.
- [ ] A new developer can clone and start the project in under 5 minutes.
