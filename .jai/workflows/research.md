# Workflow Playbook: Technical Research

> **Playbook for investigating technology choices, evaluating architectural options, and producing decision records.**

---

## Purpose

Structures technical spikes, trade-off evaluations, and architecture research into actionable, auditable recommendations recorded as Architectural Decision Records (ADRs).

---

## Operating Parameters

- **Category**: `research`
- **Roles Activated**: `Planner` → `Software Architect`
- **Planning Required**: ❌ Research process IS the plan
- **Human Approval Required**: ✅ Before committing any ADR or altering system architecture

---

## Prerequisites

1. Clear research goal or technology comparison prompt.
2. Access to domain documentation or evaluation environment.

---

## Execution Phases

```mermaid
graph TD
    A[Phase 1: Question Framing] --> B[Phase 2: Internal Survey]
    B --> C[Phase 3: External Investigation]
    C --> D[Phase 4: Synthesis & Trade-off Matrix]
    D --> E[Phase 5: ADR Authoring]
```

### Phase 1: Question Framing

- **Active Role**: `Planner`
- Define target question, constraints, performance requirements, and evaluation criteria.

### Phase 2: Internal Survey

- **Active Role**: `Planner`
- Inspect existing codebase, `docs/adr/`, `memory/strategy.md`, and current stack dependencies.
- Ensure solution fits existing repository guidelines and vendor-neutrality rules.

### Phase 3: External Investigation

- **Active Role**: `Planner`
- Consult official documentation, release notes, benchmarks, or security advisories.
- Do NOT make code modifications or install unverified packages in main workspace during research.

### Phase 4: Synthesis & Trade-off Matrix

- **Active Role**: `Software Architect`
- Construct trade-off comparison evaluating options against criteria (complexity, performance, maintainability, vendor neutrality).

### Phase 5: ADR Authoring

- **Active Role**: `Software Architect`
- Draft Architectural Decision Record in `docs/adr/<number>-<short-slug>.md`.
- Present recommendation to human stakeholders for approval.

---

## Done-When Criteria

- [ ] Clear comparison matrix evaluating at least 2 viable options.
- [ ] Vendor neutrality impact explicitly assessed.
- [ ] Recommendation justified by empirical data or authoritative documentation.
- [ ] ADR written using standard template (Status, Context, Decision, Consequences).
- [ ] ADR committed to `docs/adr/`.
