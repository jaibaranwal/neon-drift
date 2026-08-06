# Standards Engine Architecture

> **Architecture specification for technical craft standards, quality gate enforcement, standards inheritance, and exception governance in JAI AI Development OS.**

---

## 1. Executive Summary & Purpose

The **Standards Engine** is the technical craft quality control plane of **JAI AI Development OS**.

While previous subsystems defined *how tasks move* ([`execution-engine.md`](execution-engine.md)), *what tools run* ([`mcp-framework.md`](mcp-framework.md)), *what memory persists* ([`memory-engine.md`](memory-engine.md)), and *how prompts assemble* ([`prompt-engine.md`](prompt-engine.md)), the Standards Engine establishes **the explicit technical conventions, quality thresholds, and craft standards automatically followed by every AI role, workflow playbook, project template, review process, and execution gate**.

The Standards Engine ensures that software produced by AI roles is consistent, maintainable, secure, and production-grade: it enforces **language-independent Clean Architecture**, **RESTful API design**, **testing pyramid coverage**, **OWASP security hygiene**, **standardized naming conventions**, and **repository governance** across single-agent and multi-agent execution environments.

---

## 2. The 6-Stage Standards Lifecycle

Every technical standard defined in the OS operates through a deterministic 6-stage lifecycle:

```mermaid
graph TD
    S1[1. Draft Stage] --> S2[2. Validate Stage]
    S2 --> S3[3. Adopt Stage]
    S4[4. Enforce Stage]
    S3 --> S4
    S4 --> S5[5. Audit Stage]
    S5 --> S6[6. Deprecate Stage]
```

### Stage Definitions

1. **Draft Stage**: Authored as a technical specification in [`standards/`](../../standards/) detailing intent, rules, and compliance criteria.
2. **Validate Stage**: Audited against existing architecture to ensure zero conflict or duplicated guidelines with [`rules/engineering.md`](../../rules/engineering.md).
3. **Adopt Stage**: Approved and merged into the main repository baseline (`vX.Y.Z`).
4. **Enforce Stage**: Automatically bound by the Router ([`orchestration-router.md`](orchestration-router.md) Vector 5) during task execution and quality gate audits.
5. **Audit Stage**: Verified by the `Reviewer` role during Quality Gate 4 (`Review Passed`).
6. **Deprecate Stage**: Marked as `Deprecate` when superseded by a newer standard version or ADR.

---

## 3. Repository Standards Hierarchy

Standards apply through a strict 5-layer precedence hierarchy. Higher layers override conflicting lower layers:

```text
+-----------------------------------------------------------------------+
| LAYER 1: SYSTEM MANIFESTO                                             |
| Philosophy, vendor neutrality & core OS mandates                       |
| File: JAI.md                                                          |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| LAYER 2: OPERATING RULES & SAFETY                                     |
| Role contracts, safety stops & escalation rules                       |
| Files: AGENTS.md & rules/engineering.md                               |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| LAYER 3: TECHNICAL CRAFT STANDARDS                                    |
| Domain standards for coding, APIs, testing, security, naming, repos   |
| Files: standards/*.md                                                 |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| LAYER 4: PROJECT STANDARDS INHERITANCE                                |
| Project-level overrides & stack configurations                        |
| Files: .jai/memory.md & project linters                               |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| LAYER 5: TASK-SCOPED CONSTRAINTS                                      |
| Task-specific implementation criteria                                 |
| File: task.md                                                         |
+-----------------------------------------------------------------------+
```

---

## 4. Language-Independent Core Standards

The Standards Engine enforces universal, vendor-neutral engineering principles regardless of programming language or framework:

- **Clean Architecture**: Separation of concerns into Presentation, Application Logic, Domain Models, and Infrastructure adapters.
- **SOLID Principles**: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion.
- **Defensive Design**: Explicit input validation, fail-fast assertions, and zero swallowed exceptions.
- **Self-Documenting Expressiveness**: Meaningful variable names over obscure shorthand or inline comments explaining obvious code.

---

## 5. Domain Standards Framework

Technical guidance is divided into 7 domain specifications located in [`standards/`](../../standards/):

```text
standards/
├── coding.md        # Clean architecture, SOLID, comments & defensive error handling
├── api-design.md    # RESTful conventions, versioning, status codes & pagination
├── testing.md       # Testing pyramid, unit/integration/e2e & regression requirements
├── security.md      # Secret hygiene, OWASP alignment, least privilege & input sanitization
├── documentation.md # README layouts, ADR structure, CHANGELOG rules & markdown style
├── naming.md        # File, folder, class, function, branch & commit naming conventions
└── repository.md    # Repo structure, CODEOWNERS, branching strategy & release tags
```

---

## 6. Review & Quality Gates Integration

The Standards Engine integrates directly with the 7 Quality Gates defined in the [Execution Engine](execution-engine.md#7-the-7-mandatory-quality-gates):

- **Gate 3: Implementation Complete**: Verifies compliance with [`standards/coding.md`](../../standards/coding.md) and [`standards/naming.md`](../../standards/naming.md).
- **Gate 4: Review Passed**: `Reviewer` role audits diffs against [`standards/security.md`](../../standards/security.md), [`standards/api-design.md`](../../standards/api-design.md), and [`standards/testing.md`](../../standards/testing.md).
- **Gate 5: Documentation Updated**: Verifies compliance with [`standards/documentation.md`](../../standards/documentation.md).
- **Gate 6: Git Ready**: Verifies commit message formatting against [`standards/naming.md`](../../standards/naming.md) and repo standards in [`standards/repository.md`](../../standards/repository.md).

---

## 7. Versioning Strategy & Exception Handling

### Standards Versioning Strategy

All standards documents in `standards/` maintain explicit Semantic Versioning (`vX.Y.Z`) in their header metadata. Minor updates (clarifications) bump minor versions; breaking changes (new mandatory rules) bump major versions and require an ADR in `docs/adr/`.

### Exception Handling & Waiver Protocol

When a project or task requires a deviation from a standard (e.g., legacy API compatibility requiring a non-standard status code):

1. **Waiver Request**: The `Planner` or `Software Architect` documents the exception in `implementation_plan.md`.
2. **Justification**: The waiver must include technical rationale, risk analysis, and mitigation steps.
3. **Approval Gate**: Human operator must explicitly approve the exception during the Planning Approval Gate (`AGENTS.md` §4).
4. **Audit Trail**: Approved waivers are logged in `.jai/memory.md` (`Decision Memory`).

---

## 8. Future Extensibility & Automated Linter Bindings

The Standards Engine is designed for automated tooling integration:

- **Linter Rule Generation**: Standards specifications map to static analyzer configs (`.markdownlint.json`, ESLint, Ruff, PyTest).
- **AST Audit Adapters**: Future MCP language servers can read `standards/*.md` metadata to generate automated AST lint rules dynamically without changing repository architecture.
