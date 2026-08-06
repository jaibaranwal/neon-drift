# Skills System Architecture

> **Architecture specification, runtime execution model, role bindings, and lifecycle management for the skills subsystem in JAI AI Development OS.**

---

## 1. Subsystem Overview

A **Skill** is a modular, self-contained capability package that instructs AI agents on how to execute specialized engineering tasks. Skills encapsulate domain expertise, procedural playbooks, schema validation, and tool invocations into reusable assets.

```text
+-----------------------------------------------------------------------+
|                           ORCHESTRATION ENGINE                        |
|                  (Vector 4: Skill Package Binding)                    |
+-----------------------------------------------------------------------+
                                   |
                     1. Discovers & Loads Skill
                                   v
+-----------------------------------------------------------------------+
|                          SKILLS SUBSYSTEM                             |
|  +-------------------+  +-------------------+  +-------------------+  |
|  |   YAML Metadata   |  | 10-Section Spec   |  |  Resource Assets  |  |
|  +-------------------+  +-------------------+  +-------------------+  |
+-----------------------------------------------------------------------+
                                   |
                     2. Dispatches Tool Calls
                                   v
+-----------------------------------------------------------------------+
|                             MCP ENGINE                                |
|        (File System, Git, Terminal, Code Analysis Tools)              |
+-----------------------------------------------------------------------+
```

---

## 2. Package Structure & Anatomy

Every skill is maintained as a directory within `skills/`:

```text
skills/
├── README.md                 # Subsystem overview & directory index
├── ARCHITECTURE.md           # This specification
├── categories.md             # Taxonomy of skill categories
├── skill-template/           # Blueprint contract template for skill authors
│   └── SKILL.md              # Canonical 10-section template
└── <skill-name>/
    ├── SKILL.md              # REQUIRED: Skill definition with YAML frontmatter & 10 sections
    ├── scripts/              # OPTIONAL: Helper scripts and utilities
    ├── references/           # OPTIONAL: Extended domain documentation
    └── examples/             # OPTIONAL: Reference input/output files
```

---

## 3. Standard Metadata Frontmatter Contract (`SKILL.md`)

The `SKILL.md` file serves as both machine-readable manifest and human-readable instruction. The YAML frontmatter specifies execution parameters:

```yaml
---
name: skill-identifier
version: 1.0.0
description: Clear, one-sentence description of the skill capability.
roles:
  - RoleName
triggers:
  - "intent keyword"
inputs:
  - name: input_param
    type: string
    required: true
    description: Parameter explanation.
outputs:
  - name: output_result
    type: markdown
    description: Result explanation.
tags:
  - category-tag
---
```

---

## 4. Discovery & Runtime Resolution

1. **Static Discovery**: Agents parse frontmatter metadata from all `skills/*/SKILL.md` files upon session initialization or task dispatch.
2. **8-Vector Routing Match**: When a task is assigned, the Orchestration Router ([`docs/architecture/orchestration-router.md`](../docs/architecture/orchestration-router.md) Vector 4) evaluates task intent against skill `triggers`, `roles`, and `tags`.
3. **Execution Context**: The agent loads the skill's instructions into context, replacing generic heuristics with the skill's procedural steps.
4. **Tool Delegation**: If the skill specifies tool actions, the agent executes them through the MCP Engine or local automation tools.

---

## 5. Lifecycle Management & Extension Pattern

- **Authoring**: Create a directory in `skills/` using the canonical blueprint in [`skills/skill-template/SKILL.md`](skill-template/SKILL.md).
- **Versioning**: Follow Semantic Versioning. Breaking contract changes to `inputs` or `outputs` require a major version bump.
- **Backwards Compatibility**: The skill discovery model is purely additive. Adding a new skill directory requires zero modifications to core OS files.
