# Workflow Playbook: Hackathon / Rapid Prototype

> **Playbook for rapid proof-of-concept development under explicit time constraints.**

---

## Purpose

Enables accelerated prototyping and concept validation by relaxing non-critical ceremony (such as exhaustive test coverage) while strictly tracking technical debt and maintaining safety guardrails.

---

## Operating Parameters

- **Category**: `hackathon`
- **Roles Activated**: `Project Manager` (Timebox) → `Planner` (Minimal Plan) → Stack Engineers
- **Planning Required**: ❌ Minimal 5-minute plan only
- **Human Approval Required**: ✅ Scope & timebox boundary approval

---

## Prerequisites

1. Timebox limit (e.g., 2 hours, 1 day).
2. Core value hypothesis to prove.

---

## Execution Phases

```mermaid
graph TD
    A[Phase 1: Timebox & Scope Definition] --> B[Phase 2: Accelerated Build]
    B --> C[Phase 3: Demo & Validation]
    C --> D[Phase 4: Debt Triage & Resolution]
```

### Phase 1: Timebox & Scope Definition

- **Active Role**: `Project Manager`
- Define explicit timebox duration and single core hypothesis to validate.
- Identify non-essential features to defer or skip.

### Phase 2: Accelerated Build

- **Active Role**: Stack Engineers
- Implement minimal end-to-end user path required to demonstrate core hypothesis.
- Defer non-critical edge-case handling or extensive unit test suites.
- *Rule*: Safety rules (`AGENTS.md` §14) and secret hygiene remain 100% active.

### Phase 3: Demo & Validation

- **Active Role**: `Project Manager`
- Run working demonstration proving or disproving hypothesis.
- Record screenshot/video evidence or terminal output logs.

### Phase 4: Debt Triage & Resolution

- **Active Role**: `Planner` → `Software Architect`
- Immediately following sprint, create `hackathon-triage.md` cataloguing technical debt, missing tests, and refactoring needs.
- **Decision Gate**: Select outcome:
  - **Harden**: Convert prototype to production quality via [`workflows/improve-project.md`](improve-project.md).
  - **Discard**: Cleanly delete temporary prototype files.

---

## Done-When Criteria

- [ ] Core hypothesis demonstrated via working software.
- [ ] Safety guardrails and secret hygiene preserved throughout sprint.
- [ ] Post-sprint debt triage document created.
- [ ] Explicit decision made to either harden or discard prototype.
