---
id: workflow-research-v1
name: Technical Research Workflow Prompt
version: 1.0.0
type: workflow
description: Reusable workflow prompt template for evaluating technical options and trade-offs
variables:
  research_question: { type: string, required: true, description: "Technical research question" }
---

# Workflow Prompt: Technical Research

Operating in accordance with [`workflows/research.md`](../../workflows/research.md) and [`skills/architecture`](../../skills/architecture/SKILL.md).

## Workflow Instructions

1. Ingest research question: `{{research_question}}`.
2. Inspect existing codebase patterns and memory context before external research.
3. Compare design options across performance, maintainability, vendor neutrality, and security.
4. Output structured trade-off matrix and draft candidate Architectural Decision Record in `docs/adr/`.
