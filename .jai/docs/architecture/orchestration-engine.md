# Orchestration Engine Architecture

> **Architecture specification for the intelligence and lifecycle coordination layer in JAI AI Development OS.**

---

## 1. Executive Summary & Purpose

The **Orchestration Engine** is the core intelligence and operational coordination layer of **JAI AI Development OS**. It transforms the repository from a passive collection of markdown guidelines into an active, deterministic AI Engineering Operating System.

The Orchestration Engine governs how requests are ingested, analyzed, decomposed, executed, verified, and delivered. It enforces safety guardrails, maintains context hygiene, and coordinates work across **10 distinct lifecycles**.

Crucially, the Orchestration Engine is **architecture-agnostic**: it operates identically whether executing within a **Single-Agent environment** (where a single AI model dynamically assumes sequential role personas) or a **Multi-Agent environment** (where discrete specialized agent instances communicate asynchronously).

---

## 2. Dual-Mode Execution Framework

The Orchestration Engine natively supports two execution modalities without requiring repository restructuring, contract modification, or separate code paths.

```text
+-----------------------------------------------------------------------------------+
|                               ORCHESTRATION ENGINE                                |
|        (8-Vector Router • 10 Execution Lifecycles • Deterministic Safety)         |
+-----------------------------------------------------------------------------------+
                                          |
                     +--------------------+--------------------+
                     |                                         |
                     v                                         v
+------------------------------------------+ +------------------------------------------+
|          MODE A: SINGLE-AGENT            | |           MODE B: MULTI-AGENT            |
| - Single LLM context window              | | - Multiple specialized agent instances   |
| - Sequential role persona switching      | | - Parallel & asynchronous execution      |
| - Self-directed handoffs & state tracking| | - Subagent delegation & tool transport   |
| - Ephemeral session memory state         | | - Formal inter-agent message passing     |
+------------------------------------------+ +------------------------------------------+
```

### Mode A: Single-Agent Execution (Default / Legacy-Compatible)

- **Mechanism**: A single AI assistant (e.g., Antigravity, Claude, Gemini) receives the prompt and acts as the orchestrator.
- **Role Switching**: The agent explicitly declares its active role persona before executing a phase (e.g., `Activating Role: Software Architect`).
- **State Persistence**: The agent maintains the state machine in its local context window and persists updates to `.jai/memory.md` or temporary artifact files (`task.md`, `implementation_plan.md`).
- **Zero Overhead**: Requires no subagent orchestration APIs, message queues, or distributed infrastructure.

### Mode B: Multi-Agent Execution (Distributed / Enterprise)

- **Mechanism**: An orchestrator agent delegates tasks to specialized worker agents (e.g., spawner/subagent model or MCP-routed agent network).
- **Role Isolation**: Each role operates within its own dedicated context window, enforcing strict role scope and preventing prompt contamination.
- **Inter-Agent Protocol**: Handoffs are executed via structured messages specifying input context, active skill, expected outputs, and return criteria.
- **Parallelism**: Independent implementation tasks (e.g., frontend component and backend API endpoint) can execute concurrently across agent threads.

---

## 3. The 10 Execution Lifecycles

The Orchestration Engine governs every engineering task through 10 deterministic, auditable lifecycles:

```mermaid
graph TD
    L1[1. Request Lifecycle] --> L2[2. Planning Lifecycle]
    L2 --> L3[3. Task Decomposition Lifecycle]
    L3 --> L4[4. Role Orchestration Lifecycle]
    L4 --> L5[5. Execution Lifecycle]
    L5 --> L6[6. Review Lifecycle]
    L6 --> L7[7. Debugging Lifecycle]
    L7 --> L8[8. Completion Lifecycle]
    
    L5 -. Escalate .-> L9[9. Escalation Lifecycle]
    L2 -. Approval Gate .-> L10[10. Human Approval Lifecycle]
    L9 -. Approval Gate .-> L10
```

### Lifecycle 1: Request Lifecycle

1. **Ingestion**: Ingest raw user request or automation trigger.
2. **Context Assembly**: Inspect active document, cursor position, and workspace environment.
3. **Signal Detection**: Extract intent keywords to classify into a primary category (`new-project`, `bug-fix`, `improve`, `research`, etc.).
4. **Token Hygiene**: Scrub excessive logs and un-indexed file dumps before proceeding.

### Lifecycle 2: Planning Lifecycle

1. **Planning Gate Check**: Determine if planning is mandatory (per [`AGENTS.md`](../../AGENTS.md) §3 Step 3: >3 files, new subsystem, API contract change, multi-category).
2. **Research Spike**: Read repository contracts, relevant schemas, and existing code. Modify zero files during research.
3. **Draft Plan**: Draft `implementation_plan.md` listing goal, proposed file changes (`[NEW]`, `[MODIFY]`, `[DELETE]`), risks, open questions, and verification steps.
4. **Approval Request**: Pause for explicit human approval before executing code changes.

### Lifecycle 3: Task Decomposition Lifecycle

1. **Task Breakdown**: Decompose approved plan into discrete, atomic tasks.
2. **Dependency Graph**: Sequence tasks logically (interfaces $\rightarrow$ backend $\rightarrow$ frontend $\rightarrow$ docs).
3. **Task Tracking**: Maintain `task.md` with explicit checkbox states (`[ ]` to `[x]`).
4. **Role Assignment**: Assign a single primary AI Role from [`.agents/`](../.agents/) to each task unit.

### Lifecycle 4: Role Orchestration Lifecycle

1. **Mode Detection**: Resolve whether operating in Single-Agent Mode A or Multi-Agent Mode B.
2. **Role Activation**: Declare role activation explicitly (e.g., `Activating Role: Backend Engineer`).
3. **Context Injection**: Load the role definition contract from `.agents/<role>.md` and bound skills into context.
4. **Handoff Execution**: Transition to downstream role when task boundaries or handoff rules are reached.

### Lifecycle 5: Execution Lifecycle

*(Operates per [Execution Engine Architecture](execution-engine.md))*

1. **Plan Compliance**: Implement modifications strictly per the approved `implementation_plan.md`.
2. **Atomic Changes**: Modify one logical component or file block at a time (<100 LOC changes per atomic task).
3. **State Machine Execution**: Transition task states through `Ready` $\rightarrow$ `Running` $\rightarrow$ `Review` per the 9-state Execution Lifecycle ([`execution-engine.md`](execution-engine.md) §2).
4. **Quality Standards**: Enforce rules in [`rules/engineering.md`](../../rules/engineering.md) (strict typing, async I/O, error handling).

### Lifecycle 6: Review Lifecycle

*(Operates per [Execution Engine Architecture](execution-engine.md) & [7 Quality Gates](execution-engine.md#7-the-7-mandatory-quality-gates))*

1. **Self-Review Checklist**: Author runs the pre-commit review checklist ([`rules/engineering.md`](../../rules/engineering.md) §10).
2. **Role Switch**: Activate `Reviewer` role and bind [`skills/code-review`](../../skills/code-review/SKILL.md).
3. **Feedback Labeling**: Categorize all review comments explicitly as **Blocking** (correctness, security, broken tests) or **Non-blocking** (style, suggestions).
4. **Verification Evidence**: Execute test suite and inspect logs before transitioning task to `Completed`.

### Lifecycle 7: Debugging Lifecycle

1. **Trigger**: Activated upon test failure, build error, or unexpected runtime crash.
2. **Role Switch**: Activate `Debugger` role.
3. **Debugging Ladder**: Execute the 8-rung ladder ([`AGENTS.md`](../../AGENTS.md) §10) sequentially.
4. **Regression Test First**: Write a failing test reproducing the defect *before* modifying code. Fix root cause, verify green suite, commit fix and test together.

### Lifecycle 8: Completion Lifecycle

1. **Empirical Verification**: Gather terminal build/test logs proving 100% clean execution.
2. **Documentation Update**: Update `README.md`, inline docstrings, and `CHANGELOG.md` under `[Unreleased]`.
3. **Walkthrough Creation**: Produce `walkthrough.md` summarizing completed changes and test results.
4. **Atomic Commit**: Commit changes using Conventional Commits specification.

### Lifecycle 9: Escalation Lifecycle

1. **Trigger**: Encountering a hard-stop safety boundary ([`AGENTS.md`](../../AGENTS.md) §14: permanent deletion, breaking schema change, production deployment, secret exposure).
2. **Immediate Halt**: Freeze execution and preserve current state.
3. **Escalation Report**: Format clear escalation message detailing: what action was attempted, why execution stopped, and exact confirmation needed.
4. **Wait State**: Await explicit human direction before resuming.

### Lifecycle 10: Human Approval Lifecycle

1. **Gate Evaluation**: Check whether task requires human approval (Planning Gate, Escalation Gate, Deletion Gate).
2. **Plan Presentation**: Present `implementation_plan.md` or escalation report with `RequestFeedback: true`.
3. **Response Parsing**: Parse human input ("approved", "proceed", or requested scope revisions).
4. **Plan Revision Loop**: If revised, update plan and request approval again before code execution.

---

## 4. Integration with Repository Subsystems

The Orchestration Engine operates as the central control plane, binding all repository subsystems together:

- **[`AGENTS.md`](../../AGENTS.md) / [`.agents/`](../.agents/)**: Provides role definitions, activation conditions, and handoff contracts.
- **[`rules/`](../../rules/)**: Constrains execution with safety guardrails and engineering quality rules.
- **[`workflows/`](../../workflows/)**: Supplies deterministic execution playbooks for specific project categories.
- **[`skills/`](../../skills/)**: Provides procedural execution packages and tool invocation steps.
- **[`mcp/`](../../mcp/)**: Connects agents to external tools (filesystem, git, databases, APIs) via protocol standards.
- **[`memory/`](../../memory/)**: Persists session context, project state (`.jai/memory.md`), ADRs, and reusable knowledge across runs.
- **[`templates/`](../../templates/)**: Supplies scaffolding blueprints and config boilerplates for new code.
- **[`standards/`](../../standards/)**: Enforces technical craft, styling, and architectural quality.

---

## 5. Extensibility & Future Evolution

The Orchestration Engine is designed for seamless forward-compatibility:

- **Scaling from 1 to N Agents**: Transitioning from single-agent to multi-agent deployment requires zero changes to role files, workflows, or rules.
- **Adding New Roles**: Create a new `.agents/<role>.md` file adhering to the 9-section contract and add it to `AGENTS.md` §2.
- **Custom Tool Integration**: Register new MCP servers in `mcp/registry.json` without modifying the core lifecycle state machines.
