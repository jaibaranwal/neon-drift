# Prompts Subsystem

> **Specification, system prompts, role prompts, workflow prompts, and parameterized templates for JAI AI Development OS.**
> Operates in accordance with the [Prompt Engine Architecture](../docs/architecture/prompt-engine.md).

---

## Purpose

The `prompts/` subsystem governs how AI instructions are created, composed, versioned, validated, and injected with context. It treats prompts as first-class, model-agnostic engineering artifacts.

All prompt composition rules, 4-tier hierarchy specifications, and validation rules are specified in:

- [`docs/architecture/prompt-engine.md`](../docs/architecture/prompt-engine.md) — Prompt Engine Architecture

---

## Subsystem Structure & Directory Map

```text
prompts/
├── README.md                # This file
├── prompt.schema.json       # JSON Schema validating prompt manifests & templates
├── system/
│   └── system.md            # Global operating system prompt (Tier 1)
├── roles/                   # Role persona prompts for all 11 repository AI Roles (Tier 2)
│   ├── project-manager.md
│   ├── planner.md
│   ├── architect.md
│   ├── frontend.md
│   ├── backend.md
│   ├── ai-ml.md
│   ├── reviewer.md
│   ├── debugger.md
│   ├── documentation.md
│   ├── deployment.md
│   └── researcher.md
├── workflows/               # Reusable workflow prompt templates (Tier 3)
│   ├── create-project.md
│   ├── feature.md
│   ├── debug.md
│   ├── research.md
│   └── review.md
└── templates/               # Parameterized prompt templates with variable schemas (Tier 4)
    ├── task.md
    ├── architecture.md
    ├── bug-report.md
    ├── review.md
    └── research.md
```

---

## Operating Principles

- **Deterministic Assembly**: Prompts stack in deterministic order (`System` $\rightarrow$ `Role` $\rightarrow$ `Workflow` $\rightarrow$ `Task` $+$ `Injected Context`). Zero-probabilistic merging.
- **Schema Validation**: All prompt files adhere to [`prompt.schema.json`](prompt.schema.json).
- **Documented Variables**: Parameterized templates declare all `{{variable}}` placeholders in YAML frontmatter.
- **Vendor Neutrality**: Prompts use standard Markdown without proprietary XML tags or model-specific tricks.

---

## Relationship to Other Subsystems

- **[`.agents/`](../.agents/)** — Role prompts in `prompts/roles/` enforce the behavioral personas of repository AI Roles.
- **[`skills/`](../skills/README.md)** — Skills bind prompt templates as their task execution instruction layer.
- **[`memory/`](../memory/README.md)** — Context assembled by the Memory Engine is injected into task prompt templates.
