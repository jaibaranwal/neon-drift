---
id: template-architecture-v1
name: Architecture Design Template
version: 1.0.0
type: template
description: Parameterized prompt template for system design and ADR authoring
variables:
  subsystem_name: { type: string, required: true, description: "Target subsystem name" }
  design_context: { type: string, required: true, description: "Architectural context and goals" }
  tradeoffs: { type: string, required: true, description: "Trade-offs and alternative design options" }
---

# Architecture Design Template — {{subsystem_name}}

## System Context

- **Subsystem**: `{{subsystem_name}}`
- **Context & Goals**: {{design_context}}

## Design Principles

1. Maintain vendor neutrality across technology choices.
2. Enforce explicit module boundaries and schema contracts.

## Evaluated Trade-offs

{{tradeoffs}}

## Deliverables

- Draft candidate ADR in `docs/adr/`.
- Update `docs/architecture/` specification.
