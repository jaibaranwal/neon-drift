---
name: architecture
version: 1.0.0
description: Design system architecture, define machine-readable API contracts and data schemas, author ADRs, and enforce vendor neutrality.
roles:
  - Software Architect
  - Technical Researcher
triggers:
  - "design architecture"
  - "define schema"
  - "write adr"
  - "evaluate vendor neutrality"
inputs:
  - name: system_requirements
    type: string
    required: true
    description: High-level architectural requirements or decision prompt.
  - name: target_subsystem
    type: string
    required: false
    description: Specific subsystem directory impacted by architectural choices.
outputs:
  - name: adr_document
    type: markdown
    description: Architectural Decision Record in docs/adr/<number>-<slug>.md.
  - name: schema_definition
    type: json
    description: Validated JSON/YAML Schema or API contract.
tags:
  - architecture
  - adr
  - schema
  - design
---

# Universal Skill: Architecture & System Design

> **Standard capability package for system boundary design, formal API contract definitions, ADR synthesis, and vendor-neutral governance.**

---

## 1. Purpose

The `architecture` skill guides AI agents in defining system topologies, interface contracts (JSON Schema, OpenAPI), and data models while recording trade-offs as Architectural Decision Records (ADRs) per [`JAI.md`](../../JAI.md) principles.

---

## 2. When to Use

Activate this skill when:

- Designing new subsystems, integration layers, or data schemas.
- Evaluating architectural trade-offs across multiple technical options.
- Authoring permanent Architectural Decision Records in `docs/adr/`.
- Validating interfaces for model-agnostic vendor neutrality.

---

## 3. Inputs

- `system_requirements`: Functional requirements and architectural scope.
- `target_subsystem`: Relevant subsystem path (`mcp/`, `memory/`, `skills/`, etc.).
- `research_matrix`: Trade-off matrix from technical spike investigations.

---

## 4. Outputs

- `adr_document`: ADR written using standard format (Status, Context, Decision, Consequences) in `docs/adr/`.
- `schema_definition`: Fully typed machine-readable JSON/YAML schema file.

---

## 5. Required Context

- System philosophy: [`JAI.md`](../../JAI.md) (Vendor Neutrality, Modular Architecture, Protocol Standards).
- Architectural standards: [`rules/engineering.md`](../../rules/engineering.md) §1 & §7.
- ADR guide: [`docs/README.md`](../../docs/README.md) & [`templates/README.md`](../../templates/README.md).

---

## 6. Execution Process

### Step 1: Subsystem Boundary & Interface Analysis

- Inspect existing module boundaries and `ARCHITECTURE.md` contracts.
- Ensure strict separation of concerns — components communicate via explicit, versioned schemas.

### Step 2: Vendor Neutrality Audit

- Verify that proposed design introduces no hard dependencies on specific LLM vendors, cloud providers, or proprietary SDKs.
- Abstract vendor-specific behaviors behind clean adapter interfaces.

### Step 3: Schema Definition & ADR Authoring

- Draft formal JSON/YAML schemas for inputs, outputs, and message contracts.
- Author ADR in `docs/adr/<number>-<short-slug>.md` documenting: Status, Context, Decision, Consequences.
- Ensure all markdown links use relative paths.

---

## 7. Quality Checklist

- [ ] Interface contracts are fully typed and machine-verifiable.
- [ ] Architecture preserves 100% vendor neutrality per [`JAI.md`](../../JAI.md).
- [ ] ADR contains Context, Decision, and Consequences sections.
- [ ] Backward compatibility or migration path is explicitly defined.

---

## 8. Common Failure Cases & Error Recovery

- **Proprietary Vendor Lock-in**: Hardcoding OpenAI or Claude specific parameter names in core schemas. *Recovery*: Refactor parameter definitions to standard JSON Schema types.
- **Unversioned API Contracts**: Modifying schemas in-place without version flags. *Recovery*: Add semver attributes to schema metadata.

---

## 9. Success Criteria

- Architecture design is documented with clear diagrams or schemas.
- ADR is authored and saved to `docs/adr/`.
- Interface schema passes validation checks cleanly.

---

## 10. References

- [`JAI.md`](../../JAI.md) — Architecture Manifest & Philosophy
- [`rules/engineering.md`](../../rules/engineering.md) §1 — Architectural Philosophy Alignment
- [`docs/README.md`](../../docs/README.md) — ADR Conventions & Lifecycle
