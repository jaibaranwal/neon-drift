# Memory Engine Architecture

> **Architecture specification for context persistence, memory domains, AI role ownership, context assembly, and retrieval strategies in JAI AI Development OS.**

---

## 1. Executive Summary & Purpose

The **Memory Engine** is the context persistence and knowledge preservation layer of **JAI AI Development OS**. It guarantees that engineering decisions, architectural context, task trajectories, unresolved bugs, and interface contracts persist across AI agent sessions with minimal rediscovery overhead.

The Memory Engine defines **WHAT** information is remembered across 8 explicit memory domains, **WHEN** updates trigger during software engineering lifecycles, **HOW** context is deterministically assembled without bloat, **WHO** among the 11 AI Roles owns each memory domain, and **WHERE** future memory backends (vector stores, cloud sync) plug into a vendor-neutral provider interface without modifying the core repository architecture.

---

## 2. The 8 Memory Domains

Project context is partitioned into 8 specialized memory domains:

```text
+-----------------------------------------------------------------------+
|                            MEMORY ENGINE                              |
+-----------------------------------------------------------------------+
                                   |
       +---------------------------+---------------------------+
       |                                                       |
       v                                                       v
+---------------------------------------+   +---------------------------------------+
| 1. Project Memory                     |   | 2. Session Memory                     |
| Goals, metadata, stack, milestones    |   | Ephemeral context window trajectory   |
+---------------------------------------+   +---------------------------------------+
| 3. Architecture Memory                |   | 4. Decision Memory                    |
| Subsystem boundaries & topology       |   | Architectural Decision Records (ADRs) |
+---------------------------------------+   +---------------------------------------+
| 5. Task Memory                        |   | 6. Bug Memory                         |
| Active task.md, states, test evidence |   | Known defects, RCA, regression tests  |
+---------------------------------------+   +---------------------------------------+
| 7. Dependency Memory                  |   | 8. API Memory                         |
| Package versions, internal DAG graph  |   | Schemas, endpoint contracts, payloads |
+---------------------------------------+   +---------------------------------------+
```

### Domain Specifications & Schema Standards

| Memory Domain | Scope & Responsibilities | Storage Location | Retention Scope |
| :--- | :--- | :--- | :--- |
| `Project Memory` | High-level project metadata, technical stack, environment settings, entry points. | `.jai/memory.md` | Project Lifecycle |
| `Session Memory` | Ephemeral reasoning trajectory, intermediate tool outputs, active task state. | Context Window | Session Lifetime |
| `Architecture Memory` | Subsystem boundaries, module topology, layer dependencies, design rules. | `docs/architecture/` | Permanent |
| `Decision Memory` | Architectural Decision Records (ADRs), trade-offs, superseded rationales. | `docs/adr/*.md` | Permanent |
| `Task Memory` | Milestone tasks, atomic task breakdowns, done-when evidence, `task.md`. | `task.md` | Feature Lifecycle |
| `Bug Memory` | Defect reports, root cause analysis (RCA), failing regression test references. | `.jai/bugs.md` | Defect Lifecycle |
| `Dependency Memory` | External package bounds (`package.json`, `pyproject.toml`), internal DAG order. | `.jai/dependencies.md` | Project Lifecycle |
| `API Memory` | OpenAPI/AsyncAPI schemas, JSON Schemas, endpoint contracts, payload formats. | `docs/api/` / schemas | Project Lifecycle |

---

## 3. The 5-Phase Memory Lifecycle

Memory records transition through a 5-phase deterministic lifecycle during software development:

```mermaid
graph TD
    P1[1. Creation Phase] --> P2[2. Update Phase]
    P2 --> P3[3. Retrieval Phase]
    P3 --> P4[4. Archival Phase]
    P4 --> P5[5. Invalidation Phase]
```

### Automated Lifecycle Triggers

1. **Creation Phase**:
   - Triggered when a new project is scaffolded ([`project-generator.md`](project-generator.md)) $\rightarrow$ Initialize `.jai/memory.md` (`Project Memory`).
   - Triggered when a defect is detected $\rightarrow$ Instantiate entry in `.jai/bugs.md` (`Bug Memory`).
2. **Update Phase**:
   - Triggered at task state completion ([`execution-engine.md`](execution-engine.md)) $\rightarrow$ Update `task.md` (`Task Memory`).
   - Triggered when structural choices are finalized $\rightarrow$ Write `docs/adr/` (`Decision Memory`).
3. **Retrieval Phase**:
   - Triggered at session start or role switch $\rightarrow$ Execute Deterministic Retrieval Engine (Section 5).
4. **Archival Phase**:
   - Triggered upon milestone completion $\rightarrow$ Move completed task items from `task.md` to `.jai/memory.md` trajectory log.
5. **Invalidation Phase**:
   - Triggered when dependencies are upgraded or code refactored $\rightarrow$ Invalidate stale `.jai/dependencies.md` and API contracts.

---

## 4. AI Role Memory Ownership Matrix

Every memory domain is assigned an explicit primary owner and contributor from the 11 AI Roles in [`.agents/`](../../.agents/):

```text
+-----------------------------------------------------------------------+
|                    AI ROLE MEMORY OWNERSHIP MATRIX                    |
+-----------------------------------------------------------------------+
| Memory Domain         | Primary Owner           | Authorized Contributor|
+-----------------------+-------------------------+-----------------------+
| Project Memory        | Project Manager         | Planner               |
| Session Memory        | Active Orchestrator     | All Active Roles      |
| Architecture Memory   | Software Architect      | Technical Researcher  |
| Decision Memory       | Software Architect      | Planner               |
| Task Memory           | Planner                 | Stack Engineers       |
| Bug Memory            | Debugger                | Reviewer              |
| Dependency Memory     | Deployment Engineer     | Backend / Frontend    |
| API Memory            | Software Architect      | Backend / Frontend    |
+-----------------------------------------------------------------------+
```

---

## 5. Deterministic Memory Retrieval Strategy

To prevent unpredictable context injection, the Memory Engine applies a 6-parameter deterministic filtering algorithm:

$$\text{Relevance Score} = \mathbf{ActiveProject} \times \mathbf{WorkflowScope} \times \mathbf{TaskMatch} \times \mathbf{ADRBinding} \times \mathbf{BugMatch} \times \mathbf{MilestoneFilter}$$

```text
+-----------------------------------------------------------------------+
|                        CURRENT TASK & WORKFLOW                        |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                    DETERMINISTIC RETRIEVAL ENGINE                     |
| 1. Active Project      : Filter memory records for active workspace   |
| 2. Workflow Scope      : Match records for active workflow playbook   |
| 3. Task Match          : Retrieve task-specific inputs & constraints   |
| 4. ADR Binding         : Include ADRs linked to target subsystems     |
| 5. Bug Match           : Load unresolved bugs if category is bug-fix  |
| 6. Milestone Filter    : Load active milestone boundaries only        |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                       ASSEMBLED MEMORY CONTEXT                        |
+-----------------------------------------------------------------------+
```

---

## 6. Context Assembly Engine & Privacy Scrubbing

The Context Assembly Engine constructs the minimal necessary prompt context for any task unit, enforcing strict context hygiene:

```text
+-----------------------------------------------------------------------+
|                       CONTEXT ASSEMBLY PIPELINE                       |
+-----------------------------------------------------------------------+
| Step 1: Base Context     | Inject AGENTS.md §1-3 & JAI.md principles |
| Step 2: Role Contract    | Inject active .agents/<role>.md contract   |
| Step 3: Skill Package    | Inject bound skills/<skill>/SKILL.md       |
| Step 4: Memory Filter    | Inject relevant 8-Domain Memory records    |
| Step 5: Privacy Scrub    | Scrub API keys, tokens, passwords & PII    |
+-----------------------------------------------------------------------+
```

### Privacy & Scrubbing Rules

- **Zero Credentials**: Environment secrets, API tokens, and private keys must be scrubbed prior to assembling or persisting memory records.
- **Log Summarization**: Truncate un-indexed CLI outputs or stack traces to $\le 500$ bytes before inserting into context memory.

---

## 7. Future Compatibility & Provider Abstraction Layer

The Memory Engine defines a vendor-neutral provider contract (`MemoryProviderContract`) enabling seamless future migration across memory storage backends without modifying the repository architecture:

```text
+-----------------------------------------------------------------------+
|                       MEMORY PROVIDER CONTRACT                        |
|   (interface: read_domain() • write_domain() • invalidate_domain())   |
+-----------------------------------------------------------------------+
                                   |
         +-------------------------+-------------------------+
         |                         |                         |
         v                         v                         v
+-----------------+       +-----------------+       +-----------------+
| LOCAL FILESYSTEM|       | VECTOR DATABASE |       | CLOUD SYNC ADAPTER
| (Default: .jai/ |       | (Future Plugin: |       | (Future Plugin: |
| memory.md, task)|       | Chroma, Qdrant) |       | Remote Sync)    |
+-----------------+       +-----------------+       +-----------------+
```

- **Default Provider**: Local filesystem storage (`.jai/memory.md`, `task.md`, `docs/adr/`, `memory/knowledge/`).
- **Pluggable Backends**: Vector databases (semantic search over `memory/knowledge/`) or cloud synchronization backends can be registered via `mcp/` adapters without altering the 8 memory domains or role ownership rules.
