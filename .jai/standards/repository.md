# Repository Standards

> **Repository structure conventions, code ownership rules, Git branching strategy, semver release tagging, issue/PR label taxonomy, and milestone mapping for JAI AI Development OS.**
> Operates in accordance with the [Standards Engine Architecture](../docs/architecture/standards-engine.md).

---

## 1. Top-Level Repository Structure

The repository enforces a modular, decoupled directory structure:

```text
jai-ai-development-os/
├── .agents/            # Role contracts for the 11 AI Roles
├── .github/            # GitHub Actions CI/CD workflows & templates
├── docs/               # Architecture specs, ADRs & guides
│   ├── adr/            # Architectural Decision Records
│   └── architecture/   # Core subsystem specifications
├── mcp/                # MCP registry, schemas & server manifests
├── memory/             # Memory engine contracts, strategy & knowledge
├── prompts/            # System, role, workflow & template prompts
├── rules/              # Process rules & engineering standards
├── skills/             # Reusable capability skill packages
├── standards/          # Technical craft standards specifications
├── templates/          # Project starter blueprints & document templates
└── workflows/          # Execution playbooks & workflow definitions
```

---

## 2. Code Ownership & `CODEOWNERS` Protocol

- **Role Ownership Alignment**: Subsystems are mapped to responsible AI Roles per the Role Ownership Matrix in [`docs/architecture/memory-engine.md`](../docs/architecture/memory-engine.md).
- **Primary Subsystem Owners**:
  - `docs/architecture/`: `Software Architect`
  - `prompts/`: `AI/ML Engineer`
  - `skills/`: `AI/ML Engineer`
  - `mcp/`: `AI/ML Engineer`
  - `workflows/`: `Planner`
  - `.github/`: `Deployment Engineer`
  - `standards/`: `Software Architect`

---

## 3. Git Branching Strategy & Protection

- **Main Branch Protection**: `main` represents the stable, production-ready release line. Direct commits to `main` are restricted to trivial single-file documentation fixes.
- **Feature Branch Workflow**: All non-trivial changes must develop on short-lived feature branches (`feat/`, `fix/`) and merge into `main` via Pull Requests.
- **No Force Pushing**: Force-pushing (`git push --force`) to `main` is strictly forbidden under any circumstances (`AGENTS.md` §4 & §14).

---

## 4. Semantic Versioning & Release Tagging

- **Semantic Versioning (SemVer)**: Releases follow `vMAJOR.MINOR.PATCH` format (e.g., `v1.0.0`):
  - `MAJOR`: Breaking architectural changes or backward-incompatible schema updates.
  - `MINOR`: Additive sprint completion, new core subsystems, or new skills/MCP tools.
  - `PATCH`: Backward-compatible bug fixes or documentation updates.
- **Release Tags**: Git release tags (`git tag -a v1.0.0 -m "Release v1.0.0"`) must be signed and pushed upon sprint baseline approval.

---

## 5. Issue & PR Label Taxonomy

Pull requests and issues must be tagged with explicit taxonomy labels:

| Label Category | Label Name | Usage & Purpose |
| :--- | :--- | :--- |
| **Type** | `type: feature` | New feature, subsystem, or skill |
| **Type** | `type: bug` | Defect or broken behavior fix |
| **Type** | `type: docs` | Documentation or README update |
| **Subsystem** | `subsystem: orchestration` | Router, Engine, or Execution Engine |
| **Subsystem** | `subsystem: prompts` | Prompts, templates, or system prompt |
| **Subsystem** | `subsystem: memory` | Memory engine, strategy, or schemas |
| **Subsystem** | `subsystem: mcp` | MCP registry or server manifests |
| **Priority** | `priority: p0-critical` | Blocking defect or safety stop |
| **Priority** | `priority: p1-high` | High-priority sprint deliverable |

---

## 6. Milestone Mapping

Development work is tracked through explicit Sprint Milestones in `ROADMAP.md`:

- Every PR must link to its parent Milestone (e.g., `Milestone: Sprint 9 — Standards Engine`).
- A Milestone transitions to `Completed` when all contained task units pass Quality Gate 7 (`Completion Approved`).
