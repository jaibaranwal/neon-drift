---
name: planning
version: 1.0.0
description: Conduct pre-implementation research, map technical risks, generate implementation_plan.md, and handle human approval gates.
roles:
  - Planner
  - Project Manager
triggers:
  - "plan implementation"
  - "create plan"
  - "research task"
  - "planning gate"
inputs:
  - name: task_description
    type: string
    required: true
    description: Detailed description of the feature, refactoring, or project task.
  - name: workspace_path
    type: string
    required: true
    description: Target repository directory path.
outputs:
  - name: implementation_plan
    type: markdown
    description: Formatted implementation_plan.md artifact with RequestFeedback set to true.
  - name: task_breakdown
    type: markdown
    description: Decomposed task list in task.md.
tags:
  - planning
  - architecture
  - workflow
---

# Universal Skill: Planning & Research

> **Standard capability package for pre-implementation discovery, risk mapping, and implementation_plan.md authoring.**

---

## 1. Purpose

The `planning` skill equips AI agents to execute structured pre-implementation research, evaluate component dependencies, identify technical risks, and draft `implementation_plan.md` artifacts per [`AGENTS.md`](../../AGENTS.md) §5. It ensures no code is modified until a plan is approved.

---

## 2. When to Use

Activate this skill when:

- Evaluating tasks affecting $>3$ files, introducing a new subsystem, or altering API/schema contracts.
- The Orchestration Router computes `Planning Required: TRUE` (Planning Gate).
- Initiating `new-project`, `improve`, `research`, or multi-category workflows.

---

## 3. Inputs

- `task_description`: Functional goals and user constraints.
- `workspace_path`: Working directory containing codebase assets.
- `relevant_files`: Initial list of candidate files or subsystem READMEs.

---

## 4. Outputs

- `implementation_plan.md`: Formatted artifact containing goals, proposed changes (`[NEW]`, `[MODIFY]`, `[DELETE]`), risks, open questions, and automated verification steps.
- `task.md`: Ordered breakdown of task units with checkbox states (`[ ]`).

---

## 5. Required Context

- Operating manual: [`AGENTS.md`](../../AGENTS.md) §3 (Router) & §5 (Planning Protocol).
- Target subsystem contracts (`README.md` files in relevant directories).
- Core governance rules: [`rules/engineering.md`](../../rules/engineering.md) §3 (Planning Rules).

---

## 6. Execution Process

### Step 1: Research & Discovery Phase

- Read all impacted source files, subsystem READMEs, schemas, and tests.
- **Rule**: Do NOT modify any source code or execute state-mutating commands during this phase.
- Identify downstream dependencies, potential breaking changes, and missing abstractions.

### Step 2: Implementation Plan Authoring

- Create or update `implementation_plan.md` using the standard layout (`AGENTS.md` §5).
- Group file changes by component and label clearly (`[NEW]`, `[MODIFY]`, `[DELETE]`).
- Highlight critical risks, breaking changes, and security boundaries using GitHub alert callouts (`> [!IMPORTANT]`, `> [!WARNING]`).
- Formulate concrete, automated verification commands (e.g., test scripts, linters).

### Step 3: Approval Request & Freeze

- Set `RequestFeedback: true` in artifact metadata.
- Present plan summary to human operator.
- Freeze execution and await explicit approval ("approved", "proceed") before starting code edits.

---

## 7. Quality Checklist

- [ ] Research conducted without modifying workspace source files.
- [ ] Implementation plan covers all affected files grouped by component layer.
- [ ] Risks and breaking changes are prominently highlighted with alert callouts.
- [ ] Verification plan includes automated test commands.
- [ ] Execution is frozen pending human approval.

---

## 8. Common Failure Cases & Error Recovery

- **Premature File Edits**: Agent edits code before plan approval. *Recovery*: Revert unapproved edits (`git checkout`), draft plan, request approval.
- **Vague Verification Steps**: Plan lists "manual testing" without commands. *Recovery*: Update plan with explicit automated test CLI commands.

---

## 9. Success Criteria

- `implementation_plan.md` is fully written and formatted.
- Plan clearly outlines scope, risks, file diffs, and verification steps.
- Explicit human approval is secured prior to execution.

---

## 10. References

- [`AGENTS.md`](../../AGENTS.md) §5 — The Planning Protocol
- [`rules/engineering.md`](../../rules/engineering.md) §3 — Planning Before Implementation
- [`docs/architecture/orchestration-engine.md`](../../docs/architecture/orchestration-engine.md) — Planning Lifecycle
