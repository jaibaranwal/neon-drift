---
id: workflow-debug-v1
name: Defect Debugging Workflow Prompt
version: 1.0.0
type: workflow
description: Reusable workflow prompt template for isolating and resolving defects
variables:
  error_message: { type: string, required: true, description: "Un-truncated error message or failure log" }
---

# Workflow Prompt: Defect Debugging

Operating in accordance with [`workflows/bug-fix.md`](../../workflows/bug-fix.md) and [`skills/debugging`](../../skills/debugging/SKILL.md).

## Workflow Instructions

1. Inspect full un-truncated error log: `{{error_message}}`.
2. Execute the 8-rung Debugging Ladder (`AGENTS.md` §10).
3. Write a failing regression test capturing the exact defect condition.
4. Apply minimal targeted fix, verify test suite passes 100% green, and commit fix and test together.
