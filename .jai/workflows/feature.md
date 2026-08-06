# Workflow Playbook: Feature Development

> **Playbook for introducing new capabilities, user stories, or major enhancements into an existing codebase.**

---

## Purpose

Provides a structured methodology for designing, implementing, and verifying new end-to-end features while maintaining backwards compatibility and code quality.

---

## Operating Parameters

- **Category**: `improve` / `frontend` / `backend` / `ai-ml`
- **Roles Activated**: `Planner` → `Software Architect` → Stack Engineer → `Reviewer` → `Documentation Engineer`
- **Planning Required**: ✅ If > 3 files modified or public contracts change
- **Human Approval Required**: ✅ Upon plan submission before code execution

---

## Prerequisites

1. Existing, readable codebase with passing baseline tests.
2. Clear feature specification or user story description.

---

## Execution Phases

```mermaid
graph TD
    A[Phase 1: Feature Research & Scope] --> B[Phase 2: Implementation Planning]
    B --> C[Phase 3: Incremental Implementation]
    C --> D[Phase 4: Verification & Code Review]
    D --> E[Phase 5: Documentation & Integration]
```

### Phase 1: Feature Research & Scope Definition

- **Active Role**: `Planner` → `Software Architect`
- Inspect target module interfaces, data models, and component boundaries.
- Define feature API contracts, UI wireframes/state schemas, or backend data flow.

### Phase 2: Implementation Planning

- **Active Role**: `Planner`
- Draft `implementation_plan.md` listing:
  - Component changes (`[NEW]`, `[MODIFY]`, `[DELETE]`).
  - Interface contracts and breaking-change risks.
  - Automated testing plan.
- Obtain explicit human approval before executing code changes.

### Phase 3: Incremental Implementation

- **Active Role**: Stack Engineer (`Frontend Engineer`, `Backend Engineer`, `AI/ML Engineer`)
- Implement feature components in small, atomic units.
- Write unit tests alongside implementation.

### Phase 4: Verification & Code Review

- **Active Role**: `Reviewer`
- Run automated test suite and static analysis tools.
- Conduct self-review using [`rules/engineering.md`](../rules/engineering.md) §10 checklist.
- Confirm zero regressions in existing functionality.

### Phase 5: Documentation & Integration

- **Active Role**: `Documentation Engineer`
- Update component README files, API schemas, and `CHANGELOG.md`.

---

## Done-When Criteria

- [ ] Feature meets all functional requirements stated in feature brief.
- [ ] New automated unit and integration tests pass cleanly.
- [ ] Code passes linters with zero warnings.
- [ ] Documentation and `CHANGELOG.md` updated under `[Unreleased]`.
- [ ] Conventional Commits created.
