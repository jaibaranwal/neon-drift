# Templates

The `templates/` directory provides reusable project scaffolding blueprints, configuration boilerplates, and document specifications for JAI AI Development OS.

---

## Purpose

Templates are the starting points for new work. They capture the minimum viable structure and correct defaults for common project types, configuration files, and document formats — so new projects inherit the conventions defined in `standards/` from day one.

A template is a *pattern*, not an application. It contains structure and conventions, not business logic.

---

## Architecture & Subsystem Index

```text
templates/
├── README.md             # This file
├── ARCHITECTURE.md       # Template architecture, manifest schema & pipeline
├── registry.json         # Master template registry index
├── template.schema.json  # Draft 2020-12 JSON Schema for template manifests
├── project-template.md   # Architectural blueprint specification for project starters
├── projects/             # Reusable starter project blueprints
│   ├── frontend-react-vite/ # React + Vite + TypeScript web application starter
│   ├── backend-node-express/# Node.js + Express + TypeScript REST API starter
│   ├── fullstack-nextjs/    # Next.js (App Router) + TypeScript starter
│   ├── python-fastapi/      # Python + FastAPI + Uvicorn REST microservice starter
│   ├── ai-agent/            # Autonomous AI Agent / MCP Server starter
│   └── cli-tool/            # Command-line utility starter
├── configs/              # Tool config boilerplates (.eslintrc, pyproject.toml, Dockerfile, etc.)
└── documents/            # Document blueprints (ADR, RFC, feature spec, incident report)
```

---

## Operating Principles

- **Zero cruft**: Every file in a template must serve a purpose. No boilerplate for its own sake.
- **Standards by default**: Templates embed the conventions from `standards/` so new projects don't have to configure them manually.
- **Parametric**: Template variables (e.g., `{{project_name}}`, `{{author}}`) are documented in a `template.json` manifest at the template root.

---

## Relationship to Other Subsystems

- **`standards/`** — Templates are the delivery mechanism for standards.
- **`examples/`** — Templates are reusable starting points; examples are concrete, complete demonstrations.
- **`docs/`** — Document blueprints (ADR, RFC) are stored here; completed documents live in `docs/`.
