# Template System Architecture

> **Architecture specification, registry design, and manifest contracts for project scaffolding in JAI AI Development OS.**

---

## 1. Subsystem Overview

The template subsystem provides standardized architectural blueprints, configuration boilerplates, and document structures for software development. Templates enforce JAI AI OS standards from project inception, ensuring consistent linting, testing, CI/CD, and repository layout across all generated applications.

```text
+-----------------------------------------------------------------------+
|                         WORKFLOW / AGENT                              |
+-----------------------------------------------------------------------+
                                   |
                   1. Selects Template Blueprint
                                   v
+-----------------------------------------------------------------------+
|                         TEMPLATE SUBSYSTEM                            |
|  +-------------------+  +-------------------+  +-------------------+  |
|  |   template.json   |  |   File Blueprints  |  | Lifecycle Hooks   |  |
|  +-------------------+  +-------------------+  +-------------------+  |
+-----------------------------------------------------------------------+
                                   |
                   2. Interpolates & Scaffolds
                                   v
+-----------------------------------------------------------------------+
|                          TARGET WORKSPACE                             |
|       (New Project Directory with Standards & CI/CD Defaults)        |
+-----------------------------------------------------------------------+
```

---

## 2. Directory Layout & Organization

```text
templates/
├── README.md               # Subsystem overview & principles
├── ARCHITECTURE.md         # This specification
├── project-template.md     # Blueprint specification for project starters
├── projects/               # Project-level starter blueprints
├── configs/                # Tool configuration boilerplates (.eslintrc, pyproject.toml, etc.)
└── documents/              # Document blueprints (ADR, RFC, PRD)
```

---

## 3. Manifest Specification (`template.json`)

Every project template includes a `template.json` manifest defining variables, stack constraints, and post-scaffold lifecycle actions:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "name": "template-identifier",
  "version": "1.0.0",
  "description": "Single-sentence summary of template purpose.",
  "category": "frontend | backend | desktop | mobile | ai | mcp | extension",
  "variables": [
    {
      "name": "project_name",
      "type": "string",
      "required": true,
      "description": "Directory and package identifier."
    }
  ],
  "defaults": {
    "license": "MIT",
    "git_init": true
  },
  "post_scaffold": [
    "npm install",
    "git init"
  ]
}
```

---

## 4. Scaffolding Pipeline

1. **Selection**: Workflow matches user requirement against template metadata (`category`, `name`).
2. **Variable Resolution**: Resolves variable values from user input or default parameters.
3. **Template Rendering**: Renders file content, replacing template placeholder variables (`{{project_name}}`).
4. **Directory Scaffolding**: Emits file tree to target workspace path.
5. **Lifecycle Hooks**: Executes declared `post_scaffold` commands (e.g., dependency installation, initial commit).
6. **Validation**: Executes project baseline test command to verify clean setup.
