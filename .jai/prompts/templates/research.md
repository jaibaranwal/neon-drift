---
id: template-research-v1
name: Technical Research Brief Template
version: 1.0.0
type: template
description: Parameterized prompt template for technology evaluation and research briefs
variables:
  topic: { type: string, required: true, description: "Research topic or technology candidate" }
  evaluation_criteria: { type: string, required: true, description: "Criteria for comparison" }
---

# Technical Research Brief — {{topic}}

## Research Topic

- **Subject**: `{{topic}}`

## Evaluation Criteria

{{evaluation_criteria}}

## Output Format

1. Summary of findings.
2. Comparative matrix (performance, security, vendor neutrality).
3. Recommendation and draft candidate ADR.
