# Workflows

The `workflows/` directory defines multi-step execution pipelines, agent orchestration playbooks, and state transition models for JAI AI Development OS.

---

## Purpose

A workflow is a deterministic, auditable sequence of steps that an agent or automation system executes to complete a complex engineering task (e.g., scaffold a project, implement a feature, fix a bug, run a technical research spike). This subsystem defines how workflows are structured, versioned, and executed.

---

## Playbooks & Subsystem Index

```text
workflows/
├── README.md                    # This file
├── new-project.md               # Playbook: Scaffold & initialize new projects from scratch
├── feature.md                   # Playbook: Implement new capabilities & major enhancements
├── bug-fix.md                   # Playbook: Systematic defect isolation & regression-proof resolution
├── research.md                  # Playbook: Technical research & ADR synthesis
├── hackathon.md                 # Playbook: Rapid proof-of-concept prototyping under timebox
└── workflow.schema.json         # JSON Schema for declarative workflows (v0.4 target)
```

---

## Operating Principles

- **Determinism and idempotency**: Every workflow step defines what success looks like and how to verify it.
- **Framework-agnostic**: Workflow playbooks are written in human- and AI-readable Markdown executable across any agent runner.
- **Observability**: Every step emits structured trace entries or log outputs.

---

## Relationship to Other Subsystems

- **[`skills/`](../skills/)** — Workflows compose and sequence universal engineering skills ([`planning`](../skills/planning/SKILL.md), [`architecture`](../skills/architecture/SKILL.md), [`debugging`](../skills/debugging/SKILL.md), [`code-review`](../skills/code-review/SKILL.md), [`documentation`](../skills/documentation/SKILL.md), [`git-operations`](../skills/git-operations/SKILL.md)) as their atomic execution units.
- **`memory/`** — Workflow state is persisted to memory between steps for resumability.
- **`rules/`** — Governance rules constrain what actions a workflow may execute autonomously.
- **`automation/`** — Local scripts in `automation/` may trigger or bootstrap workflows.
