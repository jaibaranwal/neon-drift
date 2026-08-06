# Documentation Standards

> **Documentation standards, README formats, Architectural Decision Record (ADR) rules, CHANGELOG maintenance, and Markdown conventions for JAI AI Development OS.**
> Operates in accordance with the [Standards Engine Architecture](../docs/architecture/standards-engine.md).

---

## 1. Subsystem README Standards

Every top-level directory and subsystem in JAI AI Development OS MUST contain a standardized `README.md` following this uniform structure:

```markdown
# [Subsystem Name]

> **[One-line purpose summary statement].**
> Operates in accordance with the [Target Architecture Spec](../docs/architecture/target-spec.md).

---

## Purpose

[Detailed explanation of subsystem responsibilities and goals].

---

## Architecture & Directory Map

[Tree view of expected contents and file layout].

---

## Operating Principles

[3–5 concise bullet points establishing non-negotiable rules].

---

## Relationship to Other Subsystems

[Explicit cross-references to interacting subsystems].
```

---

## 2. Architectural Decision Record (ADR) Standards

Structural choices affecting multiple subsystems or replacing established patterns must be documented as an ADR in `docs/adr/`:

- **Naming Convention**: `docs/adr/<number>-<short-slug>.md` (e.g., `docs/adr/0001-use-mcp-for-tool-integration.md`).
- **Required Sections**:
  1. **Status**: `Proposed` | `Accepted` | `Deprecated` | `Superseded`.
  2. **Context**: Problem statement, background, and constraints.
  3. **Decision**: Explicit structural choice made.
  4. **Consequences**: Positive and negative implications of the decision.
- **Permanence**: ADRs are immutable audit records. Superseded decisions are marked `Superseded by ADR-XXXX`, never deleted.

---

## 3. CHANGELOG Maintenance Rules

All user-visible changes, features, and bug fixes must be recorded in `CHANGELOG.md` following the [Keep a Changelog](https://keepachangelog.com/) standard:

- **Target Section**: Add release notes under the `## [Unreleased]` header.
- **Categorization**: Group changes under `### Added`, `### Changed`, `### Deprecated`, `### Removed`, `### Fixed`, or `### Security`.
- **Clarity**: Write concise, developer-friendly bullet points explaining what changed and why.

---

## 4. Markdown Formatting & Relative Link Rules

- **GitHub Flavored Markdown (GFM)**: All documentation files must use standard GFM syntax and validate 100% cleanly against `.markdownlint.json`.
- **Strict Relative Links**: ALL file links must use relative Markdown paths (e.g., `[AGENTS.md](../AGENTS.md)`). **Absolute `file://` URIs are strictly forbidden in committed documentation**.
- **Blank Lines Around Elements**: Enforce single blank lines before and after headings, bullet lists, blockquotes, horizontal rules, and fenced code blocks.
- **Explicit Code Block Languages**: Every fenced code block must specify an explicit language identifier (`markdown`, `text`, `json`, `yaml`, `python`).
