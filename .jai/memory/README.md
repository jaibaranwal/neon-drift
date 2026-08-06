# Memory Subsystem

> **Context persistence, memory domains, and knowledge strategy for JAI AI Development OS.**
> Operates in accordance with the [Memory Engine Architecture](../docs/architecture/memory-engine.md).

---

## Purpose

The `memory/` subsystem governs how information is stored, retrieved, organized, and invalidated across agent sessions and multi-step engineering workflows. It defines the **8 Memory Domains**, 5-phase memory lifecycles, AI Role ownership mappings, and provider abstraction contracts.

---

## Architecture & Subsystem Index

All memory operations, context assembly rules, role ownership matrices, and provider contracts are specified in:

- [`docs/architecture/memory-engine.md`](../docs/architecture/memory-engine.md) — Memory Engine Architecture & 8 Domains
- [`memory/ARCHITECTURE.md`](ARCHITECTURE.md) — 4-Tier Persistence Architecture & Data Flow
- [`memory/strategy.md`](strategy.md) — Operational 4-Tier Strategy & `.jai/memory.md` Schemas
- [`memory/knowledge/`](knowledge/) — Tier 4 System-Wide Reusable Engineering Patterns

---

## The 8 Memory Domains

```text
1. Project Memory     : Goals, stack, environment, milestones (.jai/memory.md)
2. Session Memory     : Ephemeral context window trajectory & tool logs
3. Architecture Memory: Subsystem boundaries, module topology (docs/architecture/)
4. Decision Memory    : Architectural Decision Records (docs/adr/*.md)
5. Task Memory        : Active task.md, task states & empirical evidence
6. Bug Memory         : Known defects, RCA & failing regression tests (.jai/bugs.md)
7. Dependency Memory  : External package bounds & internal DAG (.jai/dependencies.md)
8. API Memory         : Interface contracts, schemas & endpoint payloads (docs/api/)
```

---

## Operating Principles

- **Deterministic Retrieval**: Memory filtering uses 6-parameter deterministic rules — zero probabilistic behavior.
- **Strict Privacy Scrubbing**: Credentials, tokens, PII, and raw secrets are scrubbed before persistence.
- **Provider Abstraction**: Storage layer uses an abstract provider interface supporting local files today and vector/cloud stores in future.

---

## Relationship to Other Subsystems

- **[`docs/architecture/orchestration-router.md`](../docs/architecture/orchestration-router.md)** — Vector 7 (Memory Tier Integration) manages read/write bindings.
- **[`.agents/`](../.agents/)** — AI Roles own and update explicit memory domains per the Ownership Matrix.
- **[`skills/`](../skills/README.md)** — Skills read domain memory during execution.
