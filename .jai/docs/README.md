# Docs

The `docs/` directory contains architecture specifications, Architectural Decision Records (ADRs), developer guides, and operational documentation for JAI AI Development OS.

---

## Purpose

`docs/` is the long-form documentation home. It is the right place for documents that need to live alongside the repository but are too detailed or narrative to belong in a subsystem README.

---

## Expected Contents

```text
docs/
├── README.md           # This file
├── architecture/       # System component diagrams and layer specifications
│   ├── orchestration-engine.md  # Orchestration Engine architecture & 10 lifecycles
│   ├── orchestration-router.md  # 8-Vector Deterministic Routing Engine specification
│   ├── project-generator.md     # 10-Stage Project Generation Pipeline specification
│   ├── execution-engine.md      # 9-State Task Execution Lifecycle, DAG & Quality Gates
│   ├── mcp-framework.md         # MCP Lifecycle, Registry & Deterministic Selection Engine
│   ├── memory-engine.md        # 8 Memory Domains, AI Role Ownership & Context Assembly
│   ├── prompt-engine.md        # 4-Tier Prompt Stack & Deterministic Assembly Engine
│   ├── standards-engine.md     # Technical Craft Standards & Quality Gate Enforcement Engine
│   └── project-templates-engine.md # Starter Blueprint Selection & Scaffolding Engine
├── adr/                # Architectural Decision Records
│   └── 0001-*.md       # Numbered ADRs — one file per decision
└── guides/             # Step-by-step developer and user guides
```

### ADR naming convention

```text
docs/adr/<number>-<short-slug>.md

Examples:
  docs/adr/0001-use-mcp-for-tool-integration.md
  docs/adr/0002-json-schema-for-skill-contracts.md
```

### ADR template structure

Every ADR must include:

- **Status**: Proposed | Accepted | Deprecated | Superseded
- **Context**: The problem or situation that forced a decision
- **Decision**: What was decided
- **Consequences**: What changes as a result — positive and negative

---

## Operating Principles

- **Single source of truth**: Documentation must match the current state of the codebase. Stale docs are worse than no docs.
- **ADRs are permanent**: Even superseded decisions are kept for historical context — they are marked `Superseded by ADR-XXXX`, not deleted.
- **Guides are tested**: Developer guides must be verified against the actual system before merging.

---

## Relationship to Other Subsystems

- **All subsystems** — Each subsystem's README is its own local documentation. `docs/` is for cross-cutting concerns that span multiple subsystems.
- **`rules/`** — Engineering process decisions that affect the entire repository are documented as ADRs here.
- **`templates/documents/`** — The ADR template is stored in `templates/`. Completed ADRs are filed here.
