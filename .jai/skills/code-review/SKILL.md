---
name: code-review
version: 1.0.0
description: Audit pull requests, verify engineering standards, categorize feedback into Blocking vs Non-blocking, and verify secret hygiene.
roles:
  - Reviewer
triggers:
  - "review code"
  - "audit PR"
  - "code review checklist"
  - "review diff"
inputs:
  - name: target_diff
    type: string
    required: true
    description: Git diff, pull request content, or modified file paths to review.
  - name: implementation_plan
    type: string
    required: false
    description: Approved implementation_plan.md artifact for scope comparison.
outputs:
  - name: review_report
    type: markdown
    description: Structured code review report with explicit Blocking and Non-blocking labels.
tags:
  - review
  - quality
  - audit
  - security
---

# Universal Skill: Code Review & Quality Auditing

> **Standard capability package for code quality inspection, review checklist verification, security auditing, and feedback categorization.**

---

## 1. Purpose

The `code-review` skill guides AI agents in evaluating code modifications against the mandatory **Engineering Review Checklist** ([`rules/engineering.md`](../../rules/engineering.md) §10). It ensures all feedback is explicitly categorized as **Blocking** or **Non-blocking**, preserving high code quality, type safety, and security guardrails.

---

## 2. When to Use

Activate this skill when:

- Conducting self-review prior to task completion or opening a Pull Request.
- Reviewing PR diffs or code changes in the `Reviewer` role.
- Auditing code changes for secret exposure, unhandled exceptions, or link integrity.

---

## 3. Inputs

- `target_diff`: Git commit diff, PR changes, or list of modified source files.
- `implementation_plan`: Approved plan to verify that changes remain strictly within scope.

---

## 4. Outputs

- `review_report`: Markdown review output containing explicit **Blocking** / **Non-blocking** callouts and verification status.

---

## 5. Required Context

- Engineering rules: [`rules/engineering.md`](../../rules/engineering.md) §10 (Review Checklist).
- Operating manual: [`AGENTS.md`](../../AGENTS.md) §9 (Review Process).
- System architecture: [`JAI.md`](../../JAI.md).

---

## 6. Execution Process

### Step 1: Scope & Diff Inspection

- Compare modified file paths against the approved `implementation_plan.md`.
- Ensure changes are isolated to stated scope with zero unintended side effects.

### Step 2: Quality & Security Checklist Audit

Audit diff against the checklist items in [`rules/engineering.md`](../../rules/engineering.md) §10:

- **Architecture**: Adheres to vendor neutrality and modular separation.
- **Code Quality**: Strict typing, no `any`, async I/O used, zero hardcoded magic numbers.
- **Error Handling**: Zero swallowed exceptions, dummy fallbacks, or commented assertions.
- **Security & Secrets**: Zero API keys, private tokens, or hardcoded credentials staged.
- **Documentation**: Relevant `README.md`, docstrings, and `CHANGELOG.md` updated.
- **Git Hygiene**: Commits follow Conventional Commits standard. Relative markdown links used.

### Step 3: Feedback Categorization & Report Generation

- Group every review comment explicitly into:
  - **Blocking**: Must resolve before merge (bugs, security flaws, broken tests, missing docs).
  - **Non-blocking**: Style suggestions, naming refinements, minor performance tips.
- Produce clean review verdict (Approved / Changes Requested).

---

## 7. Quality Checklist

- [ ] Review report explicitly labels every comment as Blocking or Non-blocking.
- [ ] Empirical test execution output confirmed clean.
- [ ] Secret hygiene verified (no credentials or tokens committed).
- [ ] Documentation and `CHANGELOG.md` updates confirmed present.

---

## 8. Common Failure Cases & Error Recovery

- **Unlabeled Feedback**: Providing review comments without Blocking/Non-blocking tags. *Recovery*: Re-parse review comments and prefix each bullet with explicit `[Blocking]` or `[Non-blocking]` callouts.
- **Approving Broken Tests**: Approving code with commented-out failing tests. *Recovery*: Reject review (`Changes Requested`) with `[Blocking]` tag to reinstate and fix test.

---

## 9. Success Criteria

- Review report provides actionable, categorized feedback.
- Verification is backed by empirical test logs.
- Zero security or standards violations are overlooked.

---

## 10. References

- [`rules/engineering.md`](../../rules/engineering.md) §10 — Engineering Review Checklist
- [`AGENTS.md`](../../AGENTS.md) §9 — Review Process
- [`docs/architecture/orchestration-engine.md`](../../docs/architecture/orchestration-engine.md) — Review Lifecycle
