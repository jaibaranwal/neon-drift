# Skills

The `skills/` directory contains modular, self-contained capability packages that AI agents load and execute across engineering workflows.

---

## Purpose

A skill encapsulates a specific procedural capability — instructions, prerequisites, inputs, outputs, quality checklists, error recovery procedures, and references that teach an agent how to perform a defined engineering task. Skills are the atomic capability units invoked by the [Orchestration Engine](../docs/architecture/orchestration-engine.md).

---

## Universal Core Skills Suite

The repository provides 6 production-grade **universal engineering skills** that operate across all technology stacks:

| Skill Directory | Purpose & Focus Area | Primary Roles |
| :--- | :--- | :--- |
| [`planning/`](planning/SKILL.md) | Pre-implementation research, risk mapping, `implementation_plan.md` authoring, approval gates | `Planner`, `Project Manager` |
| [`architecture/`](architecture/SKILL.md) | System design, schema contract definitions, ADR authoring, vendor neutrality audit | `Software Architect`, `Technical Researcher` |
| [`debugging/`](debugging/SKILL.md) | 8-rung Debugging Ladder execution, defect reproduction, failing regression test creation, root-cause fix | `Debugger` |
| [`code-review/`](code-review/SKILL.md) | Pre-commit checklist auditing, feedback categorization (Blocking vs Non-blocking), secret hygiene | `Reviewer` |
| [`documentation/`](documentation/SKILL.md) | Tech docs updates, JSDoc/docstrings, relative link auditing, `CHANGELOG.md` maintenance | `Documentation Engineer` |
| [`git-operations/`](git-operations/SKILL.md) | Conventional Commits formatting, atomic commit creation, feature branching rules, safety guardrails | All Roles |

---

## Architecture & Subsystem Index

```text
skills/
├── README.md                 # Subsystem overview & directory index
├── ARCHITECTURE.md           # Skills system architecture & runtime binding model
├── categories.md             # Taxonomy classification framework
├── skill-template/           # Blueprint contract template for skill creation
│   └── SKILL.md              # Canonical 10-section skill template
├── planning/                 # Universal skill: Pre-implementation research & plans
│   └── SKILL.md
├── architecture/             # Universal skill: System design & ADR authoring
│   └── SKILL.md
├── debugging/                # Universal skill: Defect isolation & regression tests
│   └── SKILL.md
├── code-review/              # Universal skill: Quality auditing & review checklists
│   └── SKILL.md
├── documentation/            # Universal skill: Tech docs & CHANGELOG maintenance
│   └── SKILL.md
└── git-operations/           # Universal skill: Conventional commits & version control
    └── SKILL.md
```

---

## Standard 10-Section `SKILL.md` Contract

Every skill within JAI AI Development OS MUST adhere to the canonical 10-section contract defined in [`skills/skill-template/SKILL.md`](skill-template/SKILL.md):

1. **YAML Frontmatter Metadata** (name, version, description, roles, triggers, inputs, outputs, tags)
2. **Purpose** — Summary of scope and goal
3. **When to Use** — Activation triggers and workflow conditions
4. **Inputs** — Parameter expectations
5. **Outputs** — Produced artifacts and state changes
6. **Required Context** — Prerequisites and context files
7. **Execution Process** — Step-by-step procedural playbook
8. **Quality Checklist** — Mandatory output validation items
9. **Common Failure Cases & Error Recovery** — Edge case handling
10. **Success Criteria** — Empirical done-when criteria
11. **References** — Links to authoritative repository rules (`rules/engineering.md`, `JAI.md`, `AGENTS.md`)

---

## Operating Principles

- **Self-contained isolation**: Each skill folder operates independently without undocumented dependencies on sibling skills.
- **Explicit contracts**: Inputs, outputs, and prerequisites are declared in `SKILL.md` frontmatter, not assumed.
- **Vendor neutrality**: Skill instructions target standard tools, schemas, and interfaces — never vendor-specific APIs.

---

## Relationship to Other Subsystems

- **[`workflows/`](../workflows/)** — Workflows compose and sequence skills to execute multi-step engineering tasks.
- **[`docs/architecture/orchestration-router.md`](../docs/architecture/orchestration-router.md)** — Vector 4 of the router binds skills dynamically based on task intent.
- **[`rules/engineering.md`](../rules/engineering.md)** — Skills enforce engineering rules and quality checklists during execution.
- **[`mcp/`](../mcp/)** — Skills delegate external file, git, and system tool actions to MCP servers.
