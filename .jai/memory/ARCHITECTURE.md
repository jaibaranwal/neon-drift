# Memory Subsystem Architecture

> **Architecture specification, data persistence models, context scrubbing rules, and domain mappings for the memory subsystem in JAI AI Development OS.**
> Operates in accordance with the [Memory Engine Architecture](../docs/architecture/memory-engine.md).

---

## 1. Subsystem Purpose & Scope

The `memory/` subsystem governs how state, session trajectory, architectural context, bug reports, and cross-project knowledge are structured, persisted, retrieved, and invalidated across AI agent sessions.

It maps the **8 Memory Domains** ([`docs/architecture/memory-engine.md`](../docs/architecture/memory-engine.md)) onto four logical persistence tiers based on volatility, persistence scope, and access patterns.

---

## 2. 4-Tier Persistence Architecture & 8 Memory Domains

```text
+-----------------------------------------------------------------------+
| TIER 1: SESSION MEMORY                                                |
| Lifetime: Single conversation session                                |
| Scope   : Session Memory domain (ephemeral context window state)      |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 2: PROJECT MEMORY                                                |
| Lifetime: Project lifecycle                                          |
| Scope   : Project Memory, Task Memory, Bug Memory, Dependency Memory  |
| Storage : .jai/memory.md, task.md, .jai/bugs.md, .jai/dependencies.md|
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 3: ARCHITECTURAL DECISIONS & APIS                                |
| Lifetime: Permanent                                                   |
| Scope   : Architecture Memory, Decision Memory, API Memory            |
| Storage : docs/architecture/*.md, docs/adr/*.md, docs/api/            |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 4: REUSABLE KNOWLEDGE                                            |
| Lifetime: Long-term / System-wide                                     |
| Storage : memory/knowledge/*.md                                       |
+-----------------------------------------------------------------------+
```

---

## 3. Data Flow & Access Model

### Read Path (Agent Session Start)

1. Agent reads [`AGENTS.md`](../AGENTS.md) and [`JAI.md`](../JAI.md) for global rules.
2. Context Assembly Engine ([`memory-engine.md`](../docs/architecture/memory-engine.md) §6) evaluates active task and retrieves required memory domains.
3. Agent reads target project `.jai/memory.md` (Tier 2) and active `task.md`.
4. Agent reads relevant [`docs/adr/`](../docs/) entries (Tier 3) if executing architectural changes.

### Write Path (Task Milestone / Session End)

1. Active AI Role updates their assigned Memory Domain per the Role Ownership Matrix ([`memory-engine.md`](../docs/architecture/memory-engine.md) §4).
2. `Planner` updates `task.md` (`Task Memory`).
3. `Software Architect` authors new ADR in `docs/adr/` (`Decision Memory`).
4. `Debugger` updates `.jai/bugs.md` (`Bug Memory`).
5. Agent distills generic engineering patterns into `memory/knowledge/` (Tier 4).

---

## 4. Privacy, Security & Scrubbing Policy

- **Zero Secret Storage**: API keys, tokens, credentials, and passwords MUST be scrubbed before persisting any data to Tier 2, 3, or 4 memory.
- **PII Protection**: Personally Identifiable Information (PII) must be sanitized before long-term persistence.
- **Context Window Hygiene**: Large un-indexed tool logs and file outputs must be summarized ($\le 500$ bytes) rather than stored verbatim in context memory.
