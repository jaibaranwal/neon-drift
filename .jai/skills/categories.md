# Skill Categories & Taxonomy

> **Standard classification framework for organizing agent capabilities in JAI AI Development OS.**

---

## Overview

To maintain clarity and support automated skill discovery, all skills are categorized into standard functional domains. Each category defines specific responsibility boundaries, primary AI Role bindings, and classification tags.

---

## Taxonomy Matrix

| Category ID | Name | Focus Area | Core Universal Skills |
| :--- | :--- | :--- | :--- |
| `planning` | Planning & Research | Pre-implementation discovery, `implementation_plan.md`, approval gates | [`planning`](planning/SKILL.md) |
| `architecture` | Architecture & Design | System boundaries, schema contract definitions, ADR synthesis | [`architecture`](architecture/SKILL.md) |
| `debugging` | Defect Isolation & Fix | 8-rung Debugging Ladder execution, failing regression tests, root cause fixes | [`debugging`](debugging/SKILL.md) |
| `code-review` | Code Quality & Audit | Pre-commit checklist verification, feedback categorization, secret hygiene | [`code-review`](code-review/SKILL.md) |
| `documentation` | Technical Writing | Tech docs updates, JSDoc/docstrings, relative link auditing, `CHANGELOG.md` | [`documentation`](documentation/SKILL.md) |
| `git-operations` | Version Control | Conventional Commits formatting, atomic commits, feature branching, safety rules | [`git-operations`](git-operations/SKILL.md) |

---

## Extension Taxonomy (Future Stack-Specific Skills)

The taxonomy matrix is structured to accommodate future stack-specific skills without restructuring the core framework:

- **Frontend Technologies**: `react`, `nextjs`, `vue`, `tailwind`
- **Backend Technologies**: `fastapi`, `nodejs`, `express`, `postgres`
- **Mobile Technologies**: `flutter`, `ios`, `android`
- **DevOps & Infrastructure**: `docker`, `kubernetes`, `terraform`, `ci-cd`
- **AI & MCP Protocols**: `mcp-server`, `prompt-tuning`, `embeddings`
