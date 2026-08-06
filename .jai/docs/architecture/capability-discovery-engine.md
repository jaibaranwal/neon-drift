# Capability Discovery Engine Architecture

> **Concise specification for runtime capability indexing, lookup, filtering, and dependency resolution in JAI AI Development OS.**

---

## 1. Purpose

The **Capability Discovery Engine** is the runtime lookup service for **JAI AI Development OS**. It provides a machine-readable discovery layer that allows the orchestration runtime to locate available **Skills**, **Workflows**, **Templates**, **MCP Servers**, **Prompt Packages**, and **AI Roles** without hard-coded paths or manual configuration.

All runtime components — the Orchestration Router, Project Generator, Execution Engine, Prompt Engine, and Memory Engine — query the discovery layer rather than resolving asset locations independently.

---

## 2. Discovery Lifecycle

```text
1. Index        → Read all capabilities/*.json indexes at runtime startup
2. Register     → Merge entries into unified registry (capabilities/registry.json)
3. Validate     → Validate every entry against capability.schema.json
4. Lookup       → Respond to queries: by id / category / tag / version / dependency / role
5. Filter       → Apply constraint predicates (status=active, version>=1.0.0)
6. Resolve Deps → Walk dependency graph; surface missing or version-incompatible deps
7. Return       → Emit matched capability manifest path(s) to caller
```

---

## 3. Directory Layout

```text
capabilities/
├── registry.json          # Unified master registry of all capabilities
├── capability.schema.json # Draft 2020-12 JSON Schema for every registry entry
├── skills.json            # Index of all registered skills
├── workflows.json         # Index of all registered workflows
├── templates.json         # Index of all registered project templates
├── mcp.json               # Index of all registered MCP servers
├── roles.json             # Index of all registered AI roles
└── prompts.json           # Index of all registered prompt packages
```

---

## 4. Lookup Rules

The engine supports lookup by the following predicates. Multiple predicates are AND-joined:

| Predicate | Example |
| :--- | :--- |
| `id` | `"planning"` |
| `category` | `"skill"`, `"workflow"`, `"template"`, `"mcp"`, `"role"`, `"prompt"` |
| `tag` | `"debugging"`, `"typescript"`, `"frontend"` |
| `version` | SemVer constraint: `">=1.0.0"` |
| `dependency` | `"skills/planning"` |
| `role` | `"planner"`, `"reviewer"` |
| `workflow` | `"bug-fix"`, `"create-project"` |
| `template` | `"frontend-react-vite"` |
| `status` | `"active"`, `"deprecated"` |

---

## 5. Versioning & Compatibility

- All entries declare a `version` field using **SemVer** (`major.minor.patch`).
- Compatibility is checked at resolve time: `required_version` constraints use `>=`, `^`, or exact pin syntax.
- Breaking changes bump the major version; the engine surfaces version-incompatible dependency warnings before instantiation.

---

## 6. Dependency Resolution

Dependencies are declared as an array of `{ "id": "<capability-id>", "version": "<semver-constraint>" }` objects. The engine resolves the full dependency graph depth-first, surfaces cycles as errors, and halts instantiation on unresolvable conflicts.

---

## 7. Extensibility

New capability categories (e.g., `"plugin"`, `"tool"`, `"extension"`) are registered by:

1. Creating a new `capabilities/<category>.json` index.
2. Adding entries to `capabilities/registry.json` with the appropriate `category` value.
3. Validating entries against `capabilities/capability.schema.json`.

No engine code changes are required to support new categories.

---

## 8. Runtime Integration

| Component | Integration Point |
| :--- | :--- |
| [Orchestration Router](orchestration-router.md) | Vectors 2, 3, 4, 6: queries index to resolve workflow, role, skill, and MCP bindings |
| [Project Generator](project-generator.md) | Stage 3–4: queries `templates.json` for blueprint matching |
| [Execution Engine](execution-engine.md) | Pre-execution gate: resolves all capability deps before task dispatch |
| [Prompt Engine](prompt-engine.md) | Assembly stage: resolves prompt package from `prompts.json` |
| [Memory Engine](memory-engine.md) | Session start: loads discovery index into session context |
| [MCP Framework](mcp-framework.md) | Server selection: queries `mcp.json` for tool binding |
| [Project Templates Engine](project-templates-engine.md) | Template selection: reads `templates.json` as authoritative index |
