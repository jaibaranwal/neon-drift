# Project Template Specification & Blueprint

> **Standard architectural blueprint format for creating project templates in `templates/projects/`.**

---

## Overview

A Project Template defines the initial file layout, configuration defaults, dependency manifests, and quality standards for a specific application stack (e.g., React SPA, FastAPI service, Next.js app, MCP server).

---

## Required Structure for Project Templates

Every project template in `templates/projects/<template-name>/` must conform to the following directory layout:

```text
templates/projects/<template-name>/
├── template.json             # REQUIRED: Manifest file defining metadata & variables
├── README.md                 # REQUIRED: Template documentation & stack guide
├── .gitignore                # REQUIRED: Baseline gitignore rules for stack
├── .github/                  # OPTIONAL: Default CI workflows for target project
│   └── workflows/
│       └── ci.yml
└── root/                     # REQUIRED: File tree rendered during scaffolding
    ├── src/
    ├── tests/
    └── package.json / pyproject.toml
```

---

## Baseline Standards Enforced by All Templates

Every project template created within JAI AI Development OS MUST include the following defaults:

1. **Version Control Hygiene**: Standard `.gitignore` file pre-configured for the target runtime.
2. **Quality Automation**: Linters (e.g., ESLint, Ruff, Flake8) and formatters pre-configured to run on build/commit.
3. **Automated Testing**: Pre-configured test framework (e.g., Vitest, Pytest, Jest) with a working sample test.
4. **Documentation**: Starter `README.md` containing setup commands, environment variables, and project structure explanation.
5. **No Absolute Paths**: All template files must use relative paths exclusively.
