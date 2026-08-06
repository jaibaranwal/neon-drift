---
id: workflow-review-v1
name: Code Review Workflow Prompt
version: 1.0.0
type: workflow
description: Reusable workflow prompt template for pre-commit code review and standards auditing
variables:
  target_diff: { type: string, required: true, description: "Code diff or modified file list undergoing review" }
---

# Workflow Prompt: Code Review

Operating in accordance with [`skills/code-review`](../../skills/code-review/SKILL.md) and [`rules/engineering.md`](../../rules/engineering.md) §10.

## Workflow Instructions

1. Inspect code diff: `{{target_diff}}`.
2. Run full pre-commit review checklist (correctness, typing, error handling, test coverage, secret hygiene).
3. Explicitly categorize every comment as **Blocking** or **Non-blocking**.
4. Produce review report and confirm verification commands passed.
