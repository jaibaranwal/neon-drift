# Workflow Playbook: New Project

> **Playbook for scaffolding, configuring, and initializing a new project from scratch.**

---

## Purpose

Establishes a deterministic, production-ready project setup following JAI AI OS standards, incorporating automated linting, test configuration, version control, and documentation from day zero.

---

## Operating Parameters

- **Category**: `new-project`
- **Roles Activated**: `Project Manager` → `Planner` → `Software Architect` → Stack Engineer → `Reviewer`
- **Planning Required**: ✅ Always
- **Human Approval Required**: ✅ Before scaffolding execution

---

## Prerequisites

1. Clear feature or project brief from user.
2. Target directory path within workspace boundaries.
3. Access to [`templates/ARCHITECTURE.md`](../templates/ARCHITECTURE.md) specifications.

---

## Execution Phases

```mermaid
graph TD
    A[Phase 1: Scope & Requirements] --> B[Phase 2: Architecture & Template Selection]
    B --> C[Phase 3: Scaffolding & Configuration]
    C --> D[Phase 4: Verification & Baseline Commit]
```

### Phase 1: Requirements & Scope Definition

- **Active Role**: `Project Manager`
- Gather product requirements, target technology stack, and operational constraints.
- Document functional and non-functional goals in an initial requirement brief.

### Phase 2: Architecture & Template Selection

- **Active Role**: `Planner` → `Software Architect`
- Select matching template blueprint from [`templates/ARCHITECTURE.md`](../templates/ARCHITECTURE.md).
- Draft `implementation_plan.md` defining project directory layout, dependencies, and configuration choices.
- Obtain explicit human approval before executing any file creation commands.

### Phase 3: Scaffolding & Configuration

- **Active Role**: Stack Engineer (e.g., `Frontend Engineer`, `Backend Engineer`)
- Initialize directory structure using chosen template manifest.
- Create `.gitignore`, `README.md`, build config (e.g., `package.json`, `pyproject.toml`), and environment file templates.
- Configure linters, formatters, and test frameworks in alignment with [`rules/engineering.md`](../rules/engineering.md).

### Phase 4: Verification & Baseline Commit

- **Active Role**: `Reviewer`
- Execute initial build and test commands (e.g., `npm run build`, `pytest`).
- Verify zero lint warnings and green test suite.
- Make atomic baseline git commit (`feat: initial project scaffold`).

---

## Done-When Criteria

- [ ] Project builds cleanly without errors or warnings.
- [ ] Automated test suite runs and passes.
- [ ] `.gitignore` and `README.md` are present and fully configured.
- [ ] Initial commit is created following Conventional Commits specification.
- [ ] A new developer can clone and start the application in under 5 minutes.
