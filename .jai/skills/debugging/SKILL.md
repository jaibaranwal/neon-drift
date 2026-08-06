---
name: debugging
version: 1.0.0
description: Isolate defects, execute the 8-rung Debugging Ladder, create failing regression tests first, and apply root-cause fixes.
roles:
  - Debugger
triggers:
  - "debug error"
  - "fix bug"
  - "troubleshoot failure"
  - "debugging ladder"
inputs:
  - name: error_log
    type: string
    required: true
    description: Full un-truncated error log output, stack trace, or failing test message.
  - name: defect_context
    type: string
    required: false
    description: Scenario or steps to reproduce the failure.
outputs:
  - name: regression_test
    type: string
    description: New automated test reproducing the failure before fix application.
  - name: root_cause_fix
    type: patch
    description: Minimal verified fix committed atomically with the regression test.
tags:
  - debugging
  - testing
  - quality
  - bugfix
---

# Universal Skill: Defect Isolation & Debugging

> **Standard capability package for systematic defect reproduction, 8-rung ladder execution, failing test creation, and root-cause resolution.**

---

## 1. Purpose

The `debugging` skill guides AI agents through the **8-rung Debugging Ladder** ([`AGENTS.md`](../../AGENTS.md) §10). It enforces deterministic reproduction and failing regression test creation *before* modifying production code, ensuring bugs are resolved at the root cause.

---

## 2. When to Use

Activate this skill when:

- Resolving broken build pipelines, test failures, or runtime exceptions.
- Executing the [`workflows/bug-fix.md`](../../workflows/bug-fix.md) playbook.
- Diagnosing unexpected multi-subsystem edge case failures.

---

## 3. Inputs

- `error_log`: Un-truncated terminal error logs, tracebacks, or panic dumps.
- `defect_context`: Environment variables, inputs, or user reports describing the defect.

---

## 4. Outputs

- `regression_test`: Automated test proving the defect exists by failing *before* any code edit.
- `root_cause_fix`: Minimal code modification addressing the root cause, verified green.

---

## 5. Required Context

- Operating manual: [`AGENTS.md`](../../AGENTS.md) §10 (The Debugging Ladder).
- Engineering guidelines: [`rules/engineering.md`](../../rules/engineering.md) §4.2 & §6.3.
- Workflow playbook: [`workflows/bug-fix.md`](../../workflows/bug-fix.md).

---

## 6. Execution Process

### Step 1: Read Complete Traceback (Ladder Rung 1)

- Fetch and read the full, un-truncated error traceback log.
- Identify exact file names, line numbers, and function call frames near the initial throw point.

### Step 2: Deterministic Reproduction (Ladder Rung 2)

- Isolate the sequence of events, inputs, and state parameters that cause the defect.
- Confirm reproduction is 100% deterministic.

### Step 3: Failing Regression Test Creation (Ladder Rungs 3–4)

- Write an automated regression test capturing the exact failure condition.
- Run the test to confirm it **fails** with the expected error message.
- Formulate **one explicit hypothesis** regarding the root cause.

### Step 4: Minimal Fix & Verification (Ladder Rungs 5–8)

- Apply minimal code modifications targeted strictly at the root cause.
- **Rule**: Never swallow exceptions, return dummy fallbacks, or comment out failing tests.
- Re-run the regression test to prove it now **passes**.
- Run the full project test suite to verify zero regressions.
- Commit fix and regression test together in a single Conventional Commit (`fix(<scope>): ...`).

---

## 7. Quality Checklist

- [ ] Full error log inspected before forming diagnostic hypotheses.
- [ ] Defect reproduced deterministically.
- [ ] New automated regression test written and confirmed failing *before* fix.
- [ ] Fix addresses underlying root cause without symptom masking.
- [ ] Fix and regression test committed together atomically.

---

## 8. Common Failure Cases & Error Recovery

- **Masking Symptoms**: Wrapping failing calls in empty try/catch blocks. *Recovery*: Remove try/catch wrapper, trace upstream data provider, fix null handling.
- **Deleting Tests**: Disabling a failing test to make CI pass. *Recovery*: Re-enable test immediately, fix underlying implementation bug.

---

## 9. Success Criteria

- Regression test fails before fix and passes after fix.
- Full test suite runs 100% green.
- Atomic commit contains both fix and regression test.

---

## 10. References

- [`AGENTS.md`](../../AGENTS.md) §10 — Debugging Strategy (The Ladder)
- [`workflows/bug-fix.md`](../../workflows/bug-fix.md) — Bug Fix Playbook
- [`rules/engineering.md`](../../rules/engineering.md) §4.2 — Error Handling & Resilience
