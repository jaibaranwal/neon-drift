# Standards Subsystem

> **Technical craft standards, coding conventions, API specifications, security guardrails, and repository governance for JAI AI Development OS.**
> Operates in accordance with the [Standards Engine Architecture](../docs/architecture/standards-engine.md).

---

## Purpose

The `standards/` subsystem defines the technical standards automatically followed by every AI role, workflow playbook, project starter template, review process, and execution gate. It complements [`rules/engineering.md`](../rules/engineering.md) (which governs process and safety) with concrete technical craft specifications.

All standards composition rules, 5-layer hierarchy specifications, quality gate integrations, and exception protocols are specified in:

- [`docs/architecture/standards-engine.md`](../docs/architecture/standards-engine.md) — Standards Engine Architecture

---

## Subsystem Structure & Directory Map

```text
standards/
├── README.md         # This subsystem index
├── coding.md         # Formatting philosophy, Clean Architecture, SOLID & error handling
├── api-design.md     # REST conventions, versioning, status codes, schemas & pagination
├── testing.md        # Testing pyramid, unit/integration/e2e & regression requirements
├── security.md       # Secret management, OWASP alignment, least privilege & sanitization
├── documentation.md # README layouts, ADR specifications, CHANGELOG rules & markdown style
├── naming.md        # Folder, file, class, function, variable, branch & commit naming
└── repository.md    # Repo structure, CODEOWNERS, branching strategy & release tags
```

---

## Operating Principles

- **Automation First**: Every standard is designed to be verifiable by an automated linter, static analyzer, or test suite.
- **Vendor Neutrality**: Principles enforce universal Clean Architecture and SOLID design rather than proprietary framework lock-in.
- **Versioned & Audited**: Standards maintain explicit Semantic Versioning (`vX.Y.Z`) and integrate directly with Quality Gate 4 (`Review Passed`).

---

## Relationship to Other Subsystems

- **[`rules/engineering.md`](../rules/engineering.md)** — Defines process, safety stops, and permissions. This subsystem defines technical craft.
- **[`docs/architecture/standards-engine.md`](../docs/architecture/standards-engine.md)** — Architectural specification governing standards lifecycles and enforcement gates.
- **[`templates/`](../templates/)** — Project starter blueprints embed the standards defined here as default configurations.
- **[`.github/workflows/`](../.github/workflows/)** — CI jobs enforce a subset of standards automatically.
