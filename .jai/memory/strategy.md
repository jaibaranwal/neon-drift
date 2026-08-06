# 4-Tier Memory Strategy

> **Operational strategy, domain mappings, and schema specifications for the 4 memory tiers defined in [`memory/ARCHITECTURE.md`](ARCHITECTURE.md).**
> Operates in accordance with the [Memory Engine Architecture](../docs/architecture/memory-engine.md).

---

## Overview

The 4-Tier Memory Strategy translates the memory architecture into concrete operational rules, file location standards, and schema contracts for AI roles working within JAI AI Development OS.

---

## Tier Specifications & Domain Mappings

### Tier 1: Session Memory

- **Domains Mapped**: `Session Memory`
- **Primary Owner**: Active Orchestrator / Active Role
- **Lifetime**: Ephemeral (duration of a single agent session).
- **Storage**: In-memory context window.
- **Governance**: Summarise prior trajectory steps when context window usage is high. Scrub sensitive tokens before passing context to child subagents.

### Tier 2: Project Memory

- **Domains Mapped**: `Project Memory`, `Task Memory`, `Bug Memory`, `Dependency Memory`
- **Primary Owners**: `Project Manager` (`Project`), `Planner` (`Task`), `Debugger` (`Bug`), `Deployment Engineer` (`Dependency`)
- **Lifetime**: Project lifecycle (persisted across sessions).
- **Storage**: Target project root at `.jai/memory.md`, `task.md`, `.jai/bugs.md`, `.jai/dependencies.md`.
- **Governance**: Written or updated by responsible AI Roles at key task milestones; read at session start during orientation.

#### `.jai/memory.md` Standard Schema

```markdown
# Project Memory — [Project Name]

## Technical Stack & Architecture
- Core Stack: [Frameworks, languages, runtime versions]
- Entry Points: [Main application entry files]

## Key Operations
- Run Command: `npm run dev` / `pytest`
- Build Command: `npm run build`

## Recent Context & Milestone State
- Last Worked: YYYY-MM-DD
- Active Focus: [Current epic/feature being built]
```

#### `.jai/bugs.md` Standard Schema

```markdown
# Bug Memory — Defect Registry

## Active Defects
- **id**: `BUG-001`
- **severity**: `P0-Critical` | `P1-High`
- **status**: `Open` | `In-Analysis` | `Resolved`
- **owner**: `Debugger`
- **reproduction**: "Steps to reproduce defect..."
- **root_cause**: "Root cause hypothesis..."
- **regression_test**: `tests/test_bug_001.py`
```

### Tier 3: Architectural Decisions & APIs

- **Domains Mapped**: `Architecture Memory`, `Decision Memory`, `API Memory`
- **Primary Owner**: `Software Architect`
- **Lifetime**: Permanent (superseded decisions retained with status update).
- **Storage**: `docs/architecture/*.md`, `docs/adr/<number>-<short-slug>.md`, `docs/api/`.
- **Governance**: Authored following standard ADR template (Status, Context, Decision, Consequences) when structural changes affect multiple subsystems.

### Tier 4: Reusable Knowledge

- **Domains Mapped**: Reusable system-wide engineering patterns.
- **Primary Owner**: `Documentation Engineer` / `Technical Researcher`
- **Lifetime**: Long-term across projects.
- **Storage**: `memory/knowledge/` directory in JAI AI Development OS repository.
- **Governance**: Files must remain vendor-neutral, generic, and decoupled from any single project codebase.
