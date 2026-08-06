# Workflow Playbook: Improve Project

> **Playbook for extending, refactoring, or enhancing an existing codebase.**

---

## Purpose

Provides a structured methodology for introducing new features, refactoring existing modules, or optimizing performance while ensuring regression-free execution and architectural consistency.

---

## Operating Parameters

- **Category**: `improve` / `frontend` / `backend` / `ai-ml`
- **Roles Activated**: `Planner` → (Stack Engineer) → `Reviewer` → `Documentation Engineer`
- **Planning Required**: ✅ If > 3 files modified or API contracts change
- **Human Approval Required**: ✅ Upon plan submission before code execution

---

## Prerequisites

1. Existing, readable codebase.
2. Verified baseline state (existing tests pass).
3. Clear feature requirement or refactoring target.

---

## Execution Phases

```mermaid
graph TD
    A[Phase 1: Code Base Audit] --> B[Phase 2: Improvement Planning]
    B --> C[Phase 3: Incremental Implementation]
    C --> D[Phase 4: Verification & Review]
    D --> E[Phase 5: Documentation & Changelog]
```

### Phase 1: Code Base Audit

- **Active Role**: `Planner`
- Inspect existing modules, interfaces, and test coverage related to the target feature.
- Identify potential risks, breaking changes, or coupled dependencies.

### Phase 2: Improvement Planning

- **Active Role**: `Planner` → `Software Architect`
- Draft `implementation_plan.md` detailing:
  - Affected components (`[MODIFY]`, `[NEW]`, `[DELETE]`).
  - Risk assessment & mitigation strategies.
  - Automated verification commands.
- Obtain explicit human approval prior to modifying source files.

### Phase 3: Incremental Implementation

- **Active Role**: Stack Engineer (`Frontend Engineer`, `Backend Engineer`, or `AI/ML Engineer`)
- Implement changes in small, atomic, logically isolated steps.
- Preserve existing public API contracts unless backwards-incompatible changes were explicitly approved.

### Phase 4: Verification & Review

- **Active Role**: `Reviewer`
- Run full test suite and static analysis tools.
- Conduct self-review against [`rules/engineering.md`](../rules/engineering.md) §10 checklist.
- Empirical evidence (terminal test output) must confirm zero regressions.

### Phase 5: Documentation & Changelog

- **Active Role**: `Documentation Engineer`
- Update relevant module README files, inline JSDoc/docstrings, and `CHANGELOG.md`.

---

## Done-When Criteria

- [ ] All new logic is covered by unit/integration tests.
- [ ] Existing test suite passes with zero regressions.
- [ ] Code complies with typed standards and style guidelines.
- [ ] `CHANGELOG.md` updated under `[Unreleased]`.
- [ ] Atomic git commits created using Conventional Commits.
