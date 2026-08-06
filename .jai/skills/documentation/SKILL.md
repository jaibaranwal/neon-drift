---
name: documentation
version: 1.0.0
description: Maintain technical documentation, format inline API docs/docstrings, audit relative links, and update CHANGELOG.md.
roles:
  - Documentation Engineer
triggers:
  - "update documentation"
  - "write docs"
  - "update changelog"
  - "audit links"
inputs:
  - name: target_files
    type: string
    required: true
    description: List of modified source code files or documentation paths to update.
  - name: change_summary
    type: string
    required: false
    description: Summary of feature changes, bug fixes, or architectural updates.
outputs:
  - name: updated_docs
    type: markdown
    description: Updated README.md, user guide, docstring, or CHANGELOG.md file.
tags:
  - documentation
  - changelog
  - markdown
  - links
---

# Universal Skill: Technical Documentation & Link Auditing

> **Standard capability package for technical documentation maintenance, relative link auditing, docstring formatting, and changelog management.**

---

## 1. Purpose

The `documentation` skill equips AI agents to maintain complete, accurate technical documentation co-located with codebase changes per [`rules/engineering.md`](../../rules/engineering.md) §7. It governs README updates, docstring formatting, relative link auditing, and `CHANGELOG.md` maintenance.

---

## 2. When to Use

Activate this skill when:

- Completing a new feature, bug fix, or architecture modification.
- Modifying subsystem contracts, folder structures, or public interfaces.
- Updating `CHANGELOG.md` under `[Unreleased]` following Keep a Changelog standards.
- Auditing markdown link integrity across repository documentation.

---

## 3. Inputs

- `target_files`: Source files or documentation paths impacted by recent changes.
- `change_summary`: Description of functional additions, deprecations, or fixes.

---

## 4. Outputs

- `updated_docs`: Updated `README.md` files, user guides, or inline docstrings.
- `changelog_entry`: New release notes entry under `[Unreleased]` in `CHANGELOG.md`.

---

## 5. Required Context

- Documentation rules: [`rules/engineering.md`](../../rules/engineering.md) §7 (Documentation Standards).
- Operating manual: [`AGENTS.md`](../../AGENTS.md) §11 (Documentation Policy).
- Changelog specification: [`CHANGELOG.md`](../../CHANGELOG.md) & [Keep a Changelog](https://keepachangelog.com/).

---

## 6. Execution Process

### Step 1: Documentation Audit & Scope Check

- Inspect modified source code files for changes in public interfaces, signatures, parameters, or configurations.
- Identify corresponding documentation files (`README.md`, subsystem guides, inline docstrings) that require synchronization.

### Step 2: Documentation Updating & Link Verification

- Update relevant `README.md` files to reflect current code state.
- Format inline docstrings/JSDoc block comments cleanly.
- **Link Rule**: Verify that all file links use standard Markdown relative paths (e.g., `[JAI.md](../JAI.md)`). Never commit absolute `file://` URIs or broken paths.

### Step 3: Changelog Entry Maintenance

- Update `CHANGELOG.md` under `[Unreleased]` following Semantic Versioning and Keep a Changelog categories:
  - `### Added`: New capabilities.
  - `### Changed`: Changes in existing functionality.
  - `### Fixed`: Defect fixes.
  - `### Deprecated`: Features to be removed.

---

## 7. Quality Checklist

- [ ] Documentation accurately reflects current codebase implementation.
- [ ] All file links use valid relative paths (zero absolute `file://` URIs).
- [ ] `CHANGELOG.md` updated under `[Unreleased]` with clear summaries.
- [ ] No historical ADRs were deleted or overwritten.

---

## 8. Common Failure Cases & Error Recovery

- **Absolute `file://` Link Commit**: Committing hardcoded local user directory paths. *Recovery*: Run search for `file://` URIs and convert to relative repo-root Markdown links.
- **Missing Changelog Update**: Completing code changes without recording release notes. *Recovery*: Append entry under `CHANGELOG.md` `[Unreleased]` section.

---

## 9. Success Criteria

- Code changes and technical documentation remain 100% in sync.
- Markdown link audit passes cleanly without broken paths.
- `CHANGELOG.md` accurately records all user-visible updates.

---

## 10. References

- [`rules/engineering.md`](../../rules/engineering.md) §7 — Documentation Standards
- [`AGENTS.md`](../../AGENTS.md) §11 — Documentation Policy
- [`CHANGELOG.md`](../../CHANGELOG.md) — Version History & Release Notes
