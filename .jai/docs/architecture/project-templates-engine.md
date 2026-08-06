# Project Templates Engine Architecture

> **Architecture specification for template selection, manifest validation, variable substitution, and project scaffolding in JAI AI Development OS.**

---

## 1. Executive Summary & Purpose

The **Project Templates Engine** is the project scaffolding and blueprint instantiation plane of **JAI AI Development OS**.

While the **Project Generator** ([`project-generator.md`](project-generator.md)) defines *how ideas transition into engineering execution plans*, the Project Templates Engine provides **the concrete, parametric starter blueprints that are instantiated and parameterized when scaffolding new software applications**.

The Project Templates Engine ensures that every newly generated project inherits repository standards ([`standards-engine.md`](standards-engine.md)) from day zero: it enforces **schema-validated manifests**, **deterministic template selection**, **regex variable substitution**, **SemVer versioning**, and **extensible post-scaffold lifecycle hooks** across single-agent and multi-agent execution environments.

---

## 2. The 6-Stage Template Lifecycle

Every starter blueprint managed by the engine transitions through a 6-stage lifecycle:

```mermaid
graph TD
    S1[1. Author Stage] --> S2[2. Validate Stage]
    S2 --> S3[3. Register Stage]
    S4[4. Select Stage]
    S3 --> S4
    S4 --> S5[5. Instantiate Stage]
    S5 --> S6[6. Verify Stage]
```

### Stage Definitions

1. **Author Stage**: Authored as a minimal reusable directory skeleton in [`templates/projects/`](../../templates/projects/) with a `template.json` manifest.
2. **Validate Stage**: Manifest audited against [`templates/template.schema.json`](../../templates/template.schema.json) for parameter schemas and structural integrity.
3. **Register Stage**: Cataloged in the master template index [`templates/registry.json`](../../templates/registry.json).
4. **Select Stage**: Deterministically matched against user requirements during Project Generator Stage 3 ([`project-generator.md`](project-generator.md)).
5. **Instantiate Stage**: File tree rendered to target workspace with placeholder variable substitution.
6. **Verify Stage**: Post-scaffold commands (`npm install`, `git init`) and baseline build verification executed.

---

## 3. Template Selection Process

Template selection is executed deterministically by matching requested project criteria against [`templates/registry.json`](../../templates/registry.json):

```text
+-----------------------------------------------------------------------+
|                    REQUESTED PROJECT CONSTRAINTS                      |
| (Category: "frontend" | Language: "typescript" | Framework: "react")  |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                     DETERMINISTIC SELECTION ENGINE                    |
| 1. Category Match        : Filter registry by target archetype        |
| 2. Stack Constraint      : Match language & framework parameters      |
| 3. Version Compatibility : Confirm SemVer template version            |
| 4. Priority Weight       : Select highest priority matching entry     |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                       SELECTED STARTER BLUEPRINT                      |
|                  (e.g., templates/projects/frontend-react-vite)       |
+-----------------------------------------------------------------------+
```

---

## 4. Variable Substitution System

The engine supports dynamic parameter substitution across all text files in a template blueprint using standard `{{variable_name}}` mustache syntax:

### Approved Core Variables

- `{{project_name}}`: Directory, package, and module identifier slug (e.g., `my-task-app`).
- `{{author}}`: Project author or organization name (e.g., `JAI AI`).
- `{{package_manager}}`: Primary package manager (`npm`, `pnpm`, `yarn`, `poetry`, `pip`).
- `{{framework}}`: Target application framework (`react`, `express`, `nextjs`, `fastapi`).
- `{{language}}`: Target programming language (`typescript`, `python`, `javascript`).
- `{{license}}`: Project open-source license (`MIT`, `Apache-2.0`, `UNLICENSED`).

### Substitution Processing

During instantiation, the engine scans template files, extracts declared placeholders from `template.json`, substitutes matching values from user inputs or defaults, and audits the rendered output for un-substituted `\{\{[a-zA-Z0-9_]+\}\}` placeholders.

---

## 5. Project Generation Flow Integration

The Project Templates Engine integrates directly into the 10-Stage Pipeline of the [Project Generator](project-generator.md):

- **Stage 3: Blueprint Selection**: Queries `templates/registry.json` to select the matching starter blueprint.
- **Stage 4: Scaffolding Engine**: Reads template directory layout, resolves `{{variable}}` payloads, writes file tree to target workspace, and runs post-scaffold hooks.
- **Stage 6: Task Generation**: Ingests template-specific task milestones into `task.md`.

---

## 6. Versioning, Validation & Extensibility

- **SemVer Versioning**: All templates declare explicit SemVer versions (`version: "1.0.0"`) in `template.json` and `registry.json`. Breaking template structure changes bump major versions.
- **Schema Validation**: All manifests validate against [`templates/template.schema.json`](../../templates/template.schema.json).
- **Extensibility**: Custom blueprints (e.g., mobile apps, desktop clients) can be added to `templates/projects/` and registered in `registry.json` without modifying core engine logic.
