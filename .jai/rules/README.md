# Rules

The `rules/` directory contains governance policies, safety guardrails, permission boundaries, and engineering process rules for JAI AI Development OS.

---

## Purpose

Rules define the constraints that all agents, automation scripts, and contributors must operate within. They are distinct from `standards/` — rules govern *whether* something may happen; standards govern *how* it should be done technically.

---

## Contents

```text
rules/
├── README.md           # This file
└── engineering.md      # Mandatory engineering rules, AI execution principles,
                        # coding standards, Git conventions, testing requirements,
                        # security practices, and the review checklist
```

---

## Operating Principles

- **Fail-safe defaults**: Any action with irreversible side effects requires explicit human confirmation before execution.
- **Machine-readable enforcement**: Rules are written in natural language but should be structured so automated validators can check compliance.
- **Audit readiness**: Rule violations must be logged with context sufficient for forensic analysis.

---

## Relationship to Other Subsystems

- **`standards/`** — Rules are process and safety policies; standards are technical quality criteria. Both must be satisfied.
- **`workflows/`** — All workflow definitions must reference and comply with the rules defined here.
- **`automation/`** — Automation scripts must implement the safety checks defined in these rules.
- **`.github/`** — GitHub Actions CI enforces a subset of these rules automatically on every PR.
