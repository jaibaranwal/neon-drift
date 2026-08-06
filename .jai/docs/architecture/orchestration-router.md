# Orchestration Router Architecture

> **Specification for the 8-Vector Deterministic Routing Engine in JAI AI Development OS.**

---

## 1. Executive Summary & Purpose

The **Orchestration Router** is the decision core of the Orchestration Engine. For every incoming user request or automated trigger, the router analyzes intent, risk, scope, and technical context to compute a deterministic **8-Vector Execution Matrix**.

This matrix dictates *whether to plan*, *which workflow to run*, *which roles to activate*, *which skills to load*, *which rules/standards to enforce*, *which MCP tools to bind*, *which memory layers to update*, and *whether human approval is required*.

---

## 2. The 8-Vector Routing Matrix

When a prompt or task is received, the Orchestration Router evaluates the following 8 vectors sequentially before any code is modified:

```text
                  +-----------------------------------+
                  |          INCOMING REQUEST         |
                  +-----------------------------------+
                                    |
                                    v
+-----------------------------------------------------------------------+
|                    8-VECTOR ROUTING EVALUATION                        |
|                                                                       |
|  1. Planning Gate Check    ------->  Is implementation_plan.md needed?|
|  2. Workflow Playbook      ------->  Which workflows/ playbook runs?  |
|  3. Role Sequence          ------->  Which .agents/ roles activate?   |
|  4. Required Skills        ------->  Which skills/ capabilities load? |
|  5. Engineering Standards  ------->  Which rules/ & standards/ apply? |
|  6. MCP Tool Binding       ------->  Which mcp/ servers bind?         |
|  7. Memory Tier Binding    ------->  Which memory/ layers read/write? |
|  8. Human Approval Gate    ------->  Is explicit confirmation needed? |
+-----------------------------------------------------------------------+
                                    |
                                    v
                  +-----------------------------------+
                  |      DETERMINISTIC ROUTE PLAN     |
                  +-----------------------------------+
```

---

## 3. Detailed Vector Evaluation Logic

### Vector 1: Planning Requirement Gate

* **Rules**: Evaluates task complexity per [`AGENTS.md`](../../AGENTS.md) §3 Step 3.
* **Output**: `Planning Required: TRUE | FALSE`
* **Trigger Conditions for TRUE**:
  * Affects $>3$ files.
  * Introduces a new subsystem or top-level directory.
  * Modifies an existing public API contract or database schema.
  * Matches 2 or more task categories simultaneously.
* **Trigger Conditions for FALSE**: Single-file bug fix with self-evident cause, documentation update, or explicit user instruction for a low-risk task.

### Vector 2: Workflow Playbook Selection

* **Rules**: Matches request signals against [`workflows/`](../../workflows/) execution playbooks, the [Project Generator Pipeline](project-generator.md), and starter blueprint manifests in [`templates/registry.json`](../../templates/registry.json) per the [Project Templates Engine Architecture](project-templates-engine.md).
* **Dispatch Table**:

| Category Signal | Matched Playbook File | Primary Pipeline Specification |
| :--- | :--- | :--- |
| `new-project`, "scaffold", "initialise" | [`workflows/create-project.md`](../../workflows/create-project.md) | [`docs/architecture/project-generator.md`](project-generator.md) |
| `bug-fix`, "broken", "failing test", "crash" | [`workflows/bug-fix.md`](../../workflows/bug-fix.md) | [`docs/architecture/orchestration-engine.md`](orchestration-engine.md) |
| `improve`, `frontend`, `backend`, `ai-ml` | [`workflows/improve-project.md`](../../workflows/improve-project.md) | [`docs/architecture/orchestration-engine.md`](orchestration-engine.md) |
| `research`, "evaluate", "compare", "spike" | [`workflows/research.md`](../../workflows/research.md) | [`docs/architecture/orchestration-engine.md`](orchestration-engine.md) |
| `hackathon`, "prototype", "POC", "timebox" | [`workflows/hackathon.md`](../../workflows/hackathon.md) | [`docs/architecture/orchestration-engine.md`](orchestration-engine.md) |

### Vector 3: AI Role Sequence Activation

* **Rules**: Selects the ordered sequence of AI Roles from [`.agents/`](../.agents/) and binds corresponding Role Prompts (`prompts/roles/*.md`) per the [Prompt Engine Architecture](prompt-engine.md).
* **Standard Role Sequences**:
  * `new-project` (via [Project Generator](project-generator.md)): `Project Manager` $\rightarrow$ `Technical Researcher` $\rightarrow$ `Software Architect` $\rightarrow$ `Planner` $\rightarrow$ Stack Engineers $\rightarrow$ `Reviewer`
  * `improve`: `Planner` $\rightarrow$ Stack Engineers (`Frontend` / `Backend` / `AI-ML`) $\rightarrow$ `Reviewer` $\rightarrow$ `Documentation Engineer`
  * `bug-fix`: `Debugger` $\rightarrow$ Stack Engineers $\rightarrow$ `Reviewer`
  * `research`: `Planner` $\rightarrow$ `Software Architect` $\rightarrow$ `Technical Researcher`
  * `deploy`: `Deployment Engineer` $\rightarrow$ `Reviewer`

### Vector 4: Skill Package Binding

* **Rules**: Matches request keywords to modular skills in [`skills/`](../../skills/).
* **Core Universal Skill Bindings**:
  * Planning & pre-implementation research $\rightarrow$ bind [`skills/planning`](../../skills/planning/SKILL.md)
  * System design & ADR authoring $\rightarrow$ bind [`skills/architecture`](../../skills/architecture/SKILL.md)
  * Defect reproduction & root-cause fix $\rightarrow$ bind [`skills/debugging`](../../skills/debugging/SKILL.md)
  * Pre-commit review & quality audit $\rightarrow$ bind [`skills/code-review`](../../skills/code-review/SKILL.md)
  * Tech docs updates & relative link audit $\rightarrow$ bind [`skills/documentation`](../../skills/documentation/SKILL.md)
  * Version control & Conventional Commits $\rightarrow$ bind [`skills/git-operations`](../../skills/git-operations/SKILL.md)

### Vector 5: Repository Rules & Standards Binding

* **Rules**: Identifies mandatory quality criteria from [`rules/engineering.md`](../../rules/engineering.md), [`standards/`](../../standards/), the [Standards Engine Architecture](standards-engine.md), and the [7 Quality Gates](execution-engine.md#7-the-7-mandatory-quality-gates).
* **Binding Logic**:
  * All tasks $\rightarrow$ Bind [`rules/engineering.md`](../../rules/engineering.md) §1–3 (Philosophy & Safety) and [`standards/documentation.md`](../../standards/documentation.md).
  * Code modification tasks $\rightarrow$ Bind [`standards/coding.md`](../../standards/coding.md), [`standards/api-design.md`](../../standards/api-design.md), [`standards/security.md`](../../standards/security.md), and `rules/engineering.md` §4 & §10.
  * Testing & defect isolation tasks $\rightarrow$ Bind [`standards/testing.md`](../../standards/testing.md).
  * Task Transitions $\rightarrow$ Enforce 7 Quality Gates ([`execution-engine.md`](execution-engine.md) §7).
  * Git & repository operations $\rightarrow$ Bind [`standards/naming.md`](../../standards/naming.md) and [`standards/repository.md`](../../standards/repository.md).

### Vector 6: MCP Integration Binding

* **Rules**: Selects required Model Context Protocol tool servers from [`mcp/registry.json`](../../mcp/registry.json) per the [MCP Framework Architecture](mcp-framework.md).
* **Binding Logic**:
  * Local file inspection & atomic modification $\rightarrow$ [`mcp/servers/filesystem.json`](../../mcp/servers/filesystem.json)
  * GitHub issues, PRs, diffs & workflows $\rightarrow$ [`mcp/servers/github.json`](../../mcp/servers/github.json)
  * Browser automation, UI testing & DOM inspection $\rightarrow$ [`mcp/servers/playwright.json`](../../mcp/servers/playwright.json)
  * Documentation lookup & semantic search $\rightarrow$ [`mcp/servers/context7.json`](../../mcp/servers/context7.json)
  * Multi-step reasoning & problem decomposition $\rightarrow$ [`mcp/servers/sequential-thinking.json`](../../mcp/servers/sequential-thinking.json)

### Vector 7: Memory Tier Integration

* **Rules**: Determines read/write interactions across the 8 Memory Domains and 4 persistence tiers per the [Memory Engine Architecture](memory-engine.md).
* **Execution Mapping**:
  * **Session Start**: Execute Deterministic Retrieval Engine ([`memory-engine.md`](memory-engine.md) §5) to read Project, Session, Architecture, Decision, Task, Bug, Dependency, and API Memory domains.
  * **Context Assembly**: Run Context Assembly Engine ([`memory-engine.md`](memory-engine.md) §6) to inject minimal task-scoped context and scrub credentials.
  * **Task Execution**: Update domain memory via assigned AI Role owners per the Ownership Matrix ([`memory-engine.md`](memory-engine.md) §4).
  * **Milestone Completion**: Archive completed tasks, update `.jai/memory.md`, author `docs/adr/` entries, and distill generic learnings into Tier 4 (`memory/knowledge/`).

### Vector 8: Human Approval Gate Check

* **Rules**: Evaluates safety rules ([`AGENTS.md`](../../AGENTS.md) §14 & `rules/engineering.md` §8).
* **Output**: `Approval Required: TRUE | FALSE`
* **Trigger Conditions for TRUE**:
  * Permanent file/directory deletion.
  * Database schema or backward-incompatible API change.
  * Deployment to any environment.
  * Handling or transmission of credentials/secrets.
  * Force-pushing or history rewriting in git.
  * Task category is `new-project` or `deploy`.

---

## 4. Single-Agent vs Multi-Agent Router Adaptation

The Orchestration Router adapts seamlessly between Single-Agent Mode A and Multi-Agent Mode B without altering the 8-Vector evaluation result:

```text
                                +-----------------------------------+
                                |    8-VECTOR ROUTER EVALUATION     |
                                +-----------------------------------+
                                                  |
                                                  v
                      +---------------------------+---------------------------+
                      |                                                       |
                      v                                                       v
+-------------------------------------------+   +-------------------------------------------+
|          SINGLE-AGENT MODE A              |   |           MULTI-AGENT MODE B              |
|                                           |   |                                           |
| 1. Evaluates 8 vectors.                   |   | 1. Evaluates 8 vectors.                   |
| 2. Operates sequentially in single LLM.   |   | 2. Orchestrator spawns worker agents for  |
| 3. Explicitly states active role persona: |   |    each role in vector 3:                 |
|    "Activating Role: Software Architect"  |   |    spawn_agent(role="architect", ...)     |
| 4. Self-executes handoffs across phases.  |   | 3. Passes vector parameters as payload.   |
+-------------------------------------------+   +-------------------------------------------+
```

### Dynamic Role Assumption in Single-Agent Mode

In Single-Agent Mode, the AI agent must **never artificially restrict itself** or skip orchestration steps. Instead, it temporarily assumes each activated role in the calculated sequence, explicitly announcing role transitions and adhering to that role's scope, forbidden actions, and handoff criteria.
