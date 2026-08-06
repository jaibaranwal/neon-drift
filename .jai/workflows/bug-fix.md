# Workflow Playbook: Bug Fix

> **Playbook for systematic defect isolation, root-cause diagnosis, and regression-proof resolution.**

---

## Purpose

Enforces the Debugging Ladder methodology (`AGENTS.md` §10) to isolate defects, verify root causes with failing tests first, and apply minimal, verifiable fixes without introducing side effects.

---

## Operating Parameters

- **Category**: `bug-fix`
- **Roles Activated**: `Debugger` → (Stack Engineer) → `Reviewer`
- **Planning Required**: ❌ Skip for single-bug fixes; ✅ If > 5 files affected
- **Human Approval Required**: ✅ If data loss, schema changes, or > 5 files affected

---

## Prerequisites

1. Error message, stack trace, or defect description.
2. Ability to run application or test suite locally.

---

## Execution Phases

```mermaid
graph TD
    A[Phase 1: Log & Error Inspection] --> B[Phase 2: Deterministic Reproduction]
    B --> C[Phase 3: Failing Test Creation]
    C --> D[Phase 4: Hypothesis Testing & Fix]
    D --> E[Phase 5: Regression Verification & Commit]
```

### Phase 1: Log & Error Inspection

- **Active Role**: `Debugger`
- Read un-truncated error logs, stack traces, and system telemetry.
- Locate line numbers and call sites of the initial throw/panic.

### Phase 2: Deterministic Reproduction

- **Active Role**: `Debugger`
- Isolate exact inputs, environment variables, or sequence of events that trigger the bug.
- Verify reproduction is 100% deterministic.

### Phase 3: Failing Test Creation

- **Active Role**: `Debugger`
- Write a automated regression test that reproduces the bug and fails *before* any fix is attempted.
- Run the test to confirm failure matches reported error behavior.

### Phase 4: Hypothesis Testing & Fix

- **Active Role**: Stack Engineer
- Formulate a single, explicit hypothesis regarding the root cause.
- Apply minimal code changes required to address the root cause (do not mask symptoms or wrap in silent catch blocks).

### Phase 5: Regression Verification & Commit

- **Active Role**: `Reviewer`
- Verify the regression test now passes cleanly.
- Run full project test suite to confirm zero side effects or regressions.
- Commit fix and regression test together in an atomic commit (`fix(<scope>): ...`).

---

## Done-When Criteria

- [ ] Defect is reproduced by a new automated test.
- [ ] Root cause (not symptom) is fixed with minimal code surface change.
- [ ] New regression test passes.
- [ ] Full test suite passes cleanly.
- [ ] Fix and test are committed together in a single Conventional Commit.
