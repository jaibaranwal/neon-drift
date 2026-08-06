# Execution Engine Architecture

> **Architecture specification for the execution engine, task dependency DAG, quality gates, and role handoffs in JAI AI Development OS.**

---

## 1. Executive Summary & Purpose

The **Execution Engine** governs the progression of engineering work from an approved implementation plan or Project Generator specification into verified completed software deliverables.

It operates strictly as an orchestration control plane: it does **not** generate application code directly, but dictates *how work transitions across states*, *how task dependencies are scheduled*, *how progress is calculated*, *how quality gates are enforced*, *how failures are handled*, and *how AI Roles coordinate handoffs*.

The Execution Engine builds directly on the [Orchestration Engine](orchestration-engine.md), [8-Vector Router](orchestration-router.md), and [Project Generator](project-generator.md), operating identically in both **Single-Agent Mode A** (sequential role assumption) and **Multi-Agent Mode B** (parallel worker subagents) without repository restructuring.

---

## 2. The 9-State Execution Lifecycle

Every task unit managed by the Execution Engine transitions through a deterministic 9-state finite state machine:

```text
                  +-----------------------------------+
                  |              QUEUED               |
                  +-----------------------------------+
                                    |
                        Prerequisites Satisfied
                                    v
                  +-----------------------------------+
                  |               READY               |
                  +-----------------------------------+
                                    |
                         Role Execution Commences
                                    v
                  +-----------------------------------+
                  |              RUNNING              |
                  +-----------------------------------+
                                    |
          +-------------------------+-------------------------+
          |                         |                         |
    External Event            Unmet Block               Code Complete
          v                         v                         v
+-------------------+     +-------------------+     +-------------------+
|      WAITING      |     |      BLOCKED      |     |      REVIEW       |
| (Human/API Gate)  |     | (Failed Prereq)   |     | (Quality Checklist|
+-------------------+     +-------------------+     +-------------------+
          |                         |                         |
   Approval Granted           Block Resolved             Review Passed
          v                         v                         v
+-------------------+     +-------------------+     +-------------------+
|      RUNNING      |     |       READY       |     |     COMPLETED     |
+-------------------+     +-------------------+     +-------------------+
                                    |                         |
                               Execution                Final Deliverable
                                 Failed                      Verified
                                    v                         v
                          +-------------------+     +-------------------+
                          |      FAILED       |     |     CANCELLED     |
                          | (Max Retries Hit) |     |  (User Aborted)   |
                          +-------------------+     +-------------------+
```

### State Definitions & Invariants

| State | Definition | Transition Criteria & Invariants |
| :--- | :--- | :--- |
| `Queued` | Task created but awaiting dependency evaluation. | Invariant: Cannot execute while prerequisites are incomplete. |
| `Ready` | Prerequisites satisfied; queued for role activation. | Transition: Moves to `Ready` when all parent DAG nodes reach `Completed`. |
| `Running` | Active role is executing code edits or analysis. | Transition: Moves from `Ready` when role declares activation. |
| `Waiting` | Paused for human approval gate or external response. | Invariant: File modifications frozen until approval received. |
| `Blocked` | Execution halted due to unresolved defect or missing asset. | Transition: Moves to `Blocked` when dependency fails or blocker is hit. |
| `Review` | Code/doc edits complete; undergoing quality checklist audit. | Transition: Moves to `Review` when author role completes execution. |
| `Completed` | Passed quality checklist, tests, and human sign-off. | Invariant: Final state; unlocks downstream dependent tasks in DAG. |
| `Failed` | Max retries exceeded or unrecoverable error hit. | Transition: Halts pipeline; triggers Escalation Lifecycle. |
| `Cancelled` | Aborted by human operator. | Invariant: Terminal state; cleans up uncommitted work. |

---

## 3. The 3-Tier Task Model

Work is structured into a 3-tier task hierarchy balancing high-level epic tracking with atomic execution units:

```text
+-----------------------------------------------------------------------+
| TIER 1: MILESTONE TASKS                                               |
| Major delivery boundary (e.g., "M1: Core API & Database Layer")       |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 2: COMPOSITE TASKS                                               |
| Multi-step feature group (e.g., "C1.2: User Authentication Service")  |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 3: ATOMIC TASKS                                                  |
| Single execution unit (<100 LOC change, assigned to 1 Role & 1 Skill) |
+-----------------------------------------------------------------------+
```

### Task Attribute Schema

Every task instance maintains the following metadata schema in `task.md`:

```markdown
- **id**: `TASK-001` (unique slug/UUID)
- **title**: "Implement JWT token validation service"
- **tier**: `Atomic` | `Composite` | `Milestone`
- **owner_role**: `Backend Engineer` (assigned from `.agents/`)
- **bound_skill**: `skills/code-review` (assigned from `skills/`)
- **priority**: `P0-Critical` | `P1-High` | `P2-Medium` | `P3-Low`
- **status**: `Queued` | `Ready` | `Running` | `Waiting` | `Blocked` | `Review` | `Completed` | `Failed` | `Cancelled`
- **estimated_effort**: `Small (<50 LOC)` | `Medium (50-100 LOC)`
- **dependencies**: [`TASK-000`] (list of prerequisite task IDs)
- **completion_criteria**:
  - [ ] Unit tests pass cleanly.
  - [ ] Zero lint warnings.
  - [ ] Docstrings co-located with code.
```

---

## 4. Dependency Engine & DAG Scheduling

The Dependency Engine computes a Directed Acyclic Graph (DAG) over all task units to guarantee deterministic execution ordering.

### Topological Scheduling Logic

1. **Validation**: Check that all prerequisite task IDs referenced in `dependencies` exist in the project `task.md`.
2. **DAG Construction**: Construct dependency graph $G = (V, E)$ where vertices $V$ are task units and edges $E$ represent `prerequisite -> dependent` relationships.
3. **Topological Sort**: Compute execution levels using Kahn's algorithm logic. Tasks with zero unresolved dependencies are assigned to execution level 0 (`Ready`).
4. **Circular Dependency Detection**: If a cycle is detected ($A \rightarrow B \rightarrow A$), the Dependency Engine immediately halts execution, logs a `CIRCULAR_DEPENDENCY_ERROR`, and requests human intervention.
5. **Blocking Relationships**:
   - `Hard-Block`: Task $B$ cannot enter `Ready` until task $A$ reaches `Completed`.
   - `Soft-Block` (Advisory): Task $B$ can begin research during task $A$, but cannot enter `Review` until task $A$ reaches `Completed`.

---

## 5. Execution Strategy Rules

The Execution Engine dynamically selects execution strategies based on DAG concurrency and task attributes:

```text
                      +-----------------------------------+
                      |      READY TASKS EVALUATION       |
                      +-----------------------------------+
                                        |
                 +----------------------+----------------------+
                 |                                             |
         DAG Dependencies Exist                       No DAG Overlap
                 v                                             v
+---------------------------------+           +---------------------------------+
|      SEQUENTIAL EXECUTION       |           |       PARALLEL EXECUTION        |
| - Execute in topological order  |           | - Mode A: Sequential tasks      |
| - Single-role focus per task    |           | - Mode B: Parallel subagents    |
+---------------------------------+           +---------------------------------+
```

- **Sequential Strategy**: Applied when tasks have strict parent-child DAG dependencies (e.g., schema definition $\rightarrow$ API endpoint $\rightarrow$ client UI component).
- **Parallel Strategy**: Applied in Multi-Agent Mode B when DAG nodes share the same topological level with zero overlapping file paths (e.g., building independent frontend components).
- **Conditional Strategy**: Applied when task execution depends on runtime environment inspection (e.g., OS platform, existing database presence).
- **Approval-Gated Strategy**: Applied when task enters an explicit Human Review Gate (e.g., Planning Gate, Deletion Gate). Execution pauses and enters `Waiting`.
- **Review-Gated Strategy**: Applied when task enters `Review`. Task cannot transition to `Completed` until the `Reviewer` role passes the quality checklist.

---

## 6. Progress Tracking Engine

Progress is tracked deterministically across tasks, milestones, and the overall project using concrete quantitative metrics:

### Metric Calculations

1. **Task Completion**: Evaluated via explicit checkbox states in `task.md`.
2. **Milestone Progress**:
   $$\text{Milestone Progress (\%)} = \left( \frac{\text{Completed Atomic Tasks in Milestone}}{\text{Total Atomic Tasks in Milestone}} \right) \times 100$$
3. **Overall Project Completion**:
   $$\text{Project Completion (\%)} = \left( \frac{\text{Total Completed Atomic Tasks}}{\text{Total Project Atomic Tasks}} \right) \times 100$$
4. **Blocked Work Tracking**: Count and display all tasks currently in `Blocked` or `Waiting` states along with their blocking prerequisite IDs.

---

## 7. The 7 Mandatory Quality Gates

A task unit cannot transition to `Completed` without passing 7 sequential Quality Gates:

```mermaid
graph LR
    Q1[1. Planning Complete] --> Q2[2. Architecture Approved]
    Q2 --> Q3[3. Implementation Complete]
    Q3 --> Q4[4. Review Passed]
    Q4 --> Q5[5. Documentation Updated]
    Q5 --> Q6[6. Git Ready]
    Q6 --> Q7[7. Completion Approved]
```

1. **Gate 1: Planning Complete**: Approved `implementation_plan.md` present with explicit human sign-off.
2. **Gate 2: Architecture Approved**: Validated schemas and signed-off ADRs in `docs/adr/`.
3. **Gate 3: Implementation Complete**: Code written, strictly typed, zero swallowed exceptions, and co-located unit tests passing.
4. **Gate 4: Review Passed**: Pre-commit review checklist ([`rules/engineering.md`](../../rules/engineering.md) §10) executed by `Reviewer` role with zero blocking items.
5. **Gate 5: Documentation Updated**: Relevant `README.md` files, docstrings, and `CHANGELOG.md` updated under `[Unreleased]`.
6. **Gate 6: Git Ready**: Atomic Conventional Commit staged, zero secrets or temporary files exposed.
7. **Gate 7: Completion Approved**: Empirical verification evidence (terminal build/test logs) verified and signed off.

---

## 8. Failure Handling & Retry Policy

When execution encounters errors, the Execution Engine applies a strict recovery protocol:

```text
                      +-----------------------------------+
                      |        EXECUTION ERROR HIT        |
                      +-----------------------------------+
                                        |
                                        v
                      +-----------------------------------+
                      |      RETRY COUNT < 3 RETRIES?     |
                      +-----------------------------------+
                                |                 |
                               YES                NO
                                v                 v
+---------------------------------+   +---------------------------------+
|      ISOLATE & DEBUG FIX        |   |     ESCALATE & PAUSE PIPELINE   |
| - Invoke Debugger role          |   | - Mark task state FAILED        |
| - Run Debugging Ladder (AGENTS) |   | - Freeze workspace state        |
| - Create regression test first  |   | - Output error report to human  |
+---------------------------------+   +---------------------------------+
```

- **Max 3 Retries Policy**: A failed task is allowed up to 3 automated repair attempts.
- **Fault Isolation**: Upon error, activate `Debugger` role and bind [`skills/debugging`](../../skills/debugging/SKILL.md).
- **Rollback Guidance**: If an edit leaves the repository in a broken state, execute clean rollback (`git checkout -- <file>`) before re-attempting a fix.
- **Escalation Trigger**: If retries reach 3 or a safety rule is hit ([`AGENTS.md`](../../AGENTS.md) §14), transition task state to `Failed`, freeze pipeline, and escalate to human operator with an un-truncated error report.

---

## 9. AI Role Coordination & Handoff Flow

The Execution Engine coordinates role handoffs across the 11 AI Roles in [`.agents/`](../.agents/) via structured context payloads:

```text
Planner ──> Architect ──> Researcher ──> Stack Engineers ──> Reviewer ──> Debugger ──> Docs ──> Deploy ──> Git Ops
```

### Role Handoff Protocol

1. **Payload Specification**: Every handoff transfers: active task ID, target workspace path, modified file list, active skill, and output verification logs.
2. **Role Handoff Matrix**:

| Source Role | Trigger Condition | Destination Role | Handed-Off Payload |
| :--- | :--- | :--- | :--- |
| `Planner` | `implementation_plan.md` approved | `Software Architect` or Stack Engineers | Approved plan & `task.md` |
| `Software Architect` | Schemas & ADRs authored | Stack Engineers | Validated API specs & ADR links |
| Stack Engineers | Implementation code complete | `Reviewer` | Git diff & test execution logs |
| `Reviewer` | Blocking review comments hit | Authoring Stack Engineer | Categorized review feedback report |
| `Reviewer` | Review passed cleanly | `Documentation Engineer` | Approved diff & test evidence |
| Stack / Reviewer | Test failure or crash hit | `Debugger` | Un-truncated log & stack trace |
| `Debugger` | Regression test & fix verified | `Reviewer` | Fix commit & green test output |
| `Documentation` | Docs & CHANGELOG updated | `Deployment Engineer` / Git | Updated doc files & changelog |

---

## 10. Subsystem Integration & Future Compatibility

- **Orchestration Engine & Router**: Integrates with Lifecycles 5 & 6 and Router Vectors 3 & 5.
- **Project Generator**: Ingests Stage 6 task breakdowns and Stage 7 role assignments.
- **Skills Engine**: Invokes universal capability packages (`skills/planning`, `skills/architecture`, `skills/debugging`, `skills/code-review`, `skills/documentation`, `skills/git-operations`).
- **Memory Architecture**: Updates session context (Tier 1) and `.jai/memory.md` (Tier 2) upon task transitions.
- **Mode A vs Mode B Compatibility**: Operates seamlessly in Single-Agent Mode A (sequential role switching) and Multi-Agent Mode B (parallel worker subagents) with zero contract changes.
