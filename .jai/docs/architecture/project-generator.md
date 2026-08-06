# Project Generator Architecture

> **Architecture specification for the project generation pipeline and primary entry point for new software development in JAI AI Development OS.**

---

## 1. Executive Summary & Purpose

The **Project Generator** is the primary entry point and orchestrator for creating new software applications within **JAI AI Development OS**. It transforms a high-level user concept or product brief into a structured, production-ready engineering execution plan.

Rather than generating raw application code directly, the Project Generator governs the **end-to-end orchestration pipeline**. It decomposes ideas into formal requirements, selects architecture patterns and technology stacks, maps tasks to repository AI Roles, binds reusable skills, selects execution workflows, and enforces mandatory human approval gates.

```text
+-----------------------------------------------------------------------+
|                              USER IDEA                                |
|        ("Build a real-time collaborative task management app")        |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                      PROJECT GENERATOR PIPELINE                       |
|  1. Idea Analysis           2. Requirements Discovery                 |
|  3. Research Gate           4. Architecture Phase                     |
|  5. Planning Phase          6. Task Generation                        |
|  7. Role Assignment         8. Skill Assignment                       |
|  9. Workflow Selection     10. Human Review Gates                     |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                    STRUCTURED EXECUTION PLAN                          |
|   (implementation_plan.md • task.md • Role & Skill Binds • ADRs)    |
+-----------------------------------------------------------------------+
```

---

## 2. The 10-Stage Generation Pipeline

The Project Generator processes incoming requests through 10 deterministic pipeline stages:

```mermaid
graph TD
    S1[1. Idea Analysis] --> S2[2. Requirements Discovery]
    S2 --> S3[3. Research Phase]
    S3 --> S4[4. Architecture Phase]
    S4 --> S5[5. Planning Phase]
    S5 --> S6[6. Task Generation]
    S6 --> S7[7. AI Role Assignment]
    S7 --> S8[8. Skill Assignment]
    S8 --> S9[9. Workflow Selection]
    S9 --> S10[10. Human Review Gates]
```

### Stage 1: Idea Analysis

1. **Request Ingestion**: Analyze prompt intent, domain keywords, and target goals.
2. **Ambiguity & Missing Information Detection**: Check if key constraints (target platform, performance metrics, user scale, state persistence requirements) are missing.
3. **Project Classification**: Classify the project into a canonical archetype:
   - `frontend-spa`: Single-page client web application (React, Vue, Vite).
   - `backend-api`: Server API or microservice (FastAPI, Node.js, Express, Go).
   - `fullstack-app`: End-to-end web app with client, server, and database (Next.js, FastAPI + React).
   - `cli-tool`: Command-line utility or script package (Node CLI, Python Click/Typer).
   - `ai-agent-mcp`: AI agent, skill package, or MCP server definition (`mcp/`, `skills/`).
   - `mobile-app`: Mobile client application (Flutter, iOS, Android).

### Stage 2: Requirements Discovery

1. **Functional Requirements**: Enumerate primary user features, user flows, and interface capabilities.
2. **Non-Functional Requirements**: Define quality thresholds for performance (Core Web Vitals, response latency), accessibility (WCAG AA), security (auth, input sanitization), and test coverage thresholds.
3. **Assumptions & Risks**: Explicitly document technical assumptions, external API dependencies, and high-risk complexity items.

### Stage 3: Research Phase

1. **Research Gate Check**: Determine whether external technical research is required per [`docs/architecture/orchestration-router.md`](orchestration-router.md).
2. **Repository Memory Audit**: Inspect [`memory/strategy.md`](../../memory/strategy.md) (Tier 2 `.jai/memory.md`, Tier 3 ADRs, Tier 4 Knowledge) to reuse existing repository patterns.
3. **Research Spike Trigger**: If existing knowledge is insufficient, invoke [`skills/planning`](../../skills/planning/SKILL.md) and [`workflows/research.md`](../../workflows/research.md) to author an ADR before proceeding.

### Stage 4: Architecture Phase

1. **Subsystem Topology Design**: Outline application module boundaries and directory layouts.
2. **Technology Selection**: Recommend vendor-neutral libraries, frameworks, and language runtimes matching project classification.
3. **Template Blueprint Matching**: Select corresponding starter blueprint from [`templates/registry.json`](../../templates/registry.json) per the [Project Templates Engine Architecture](project-templates-engine.md).
4. **Core Skill Binding**: Bind mandatory capabilities from [`skills/`](../../skills/).

### Stage 5: Planning Phase

1. **Milestones**: Establish sequential project delivery milestones (scaffold $\rightarrow$ core APIs $\rightarrow$ UI components $\rightarrow$ integration $\rightarrow$ deployment).
2. **Implementation Sequence**: Determine component ordering (data contracts $\rightarrow$ backend services $\rightarrow$ client UI).
3. **Testing Strategy**: Define unit, integration, and schema verification requirements.
4. **Deployment Strategy**: Outline CI/CD workflow requirements, containerization, and environment manifests.

### Stage 6: Task Generation

1. **Granular Breakdown**: Decompose milestones into atomic engineering task units ($<100$ LOC changes per unit).
2. **Input/Output Definition**: Specify precise input parameters, expected deliverables, and done-when criteria for each task.
3. **Task State Artifact**: Write initial task breakdown to `task.md` with checkbox items (`[ ]`).

### Stage 7: AI Role Assignment

Map every generated task unit to a specific repository AI Role from [`.agents/`](../../.agents/):

| Task Type | Assigned AI Role | Reference Contract |
| :--- | :--- | :--- |
| Requirements & Scope | `Project Manager` | [`.agents/project-manager.md`](../../.agents/project-manager.md) |
| Research & Spikes | `Technical Researcher` | [`.agents/researcher.md`](../../.agents/researcher.md) |
| Architecture & Schemas | `Software Architect` | [`.agents/architect.md`](../../.agents/architect.md) |
| Implementation Plan | `Planner` | [`.agents/planner.md`](../../.agents/planner.md) |
| Client UI Components | `Frontend Engineer` | [`.agents/frontend.md`](../../.agents/frontend.md) |
| Server APIs & Database | `Backend Engineer` | [`.agents/backend.md`](../../.agents/backend.md) |
| Agent Logic & MCP | `AI/ML Engineer` | [`.agents/ai-ml.md`](../../.agents/ai-ml.md) |
| Review & Standards Audit | `Reviewer` | [`.agents/reviewer.md`](../../.agents/reviewer.md) |
| Defect Resolution | `Debugger` | [`.agents/debugger.md`](../../.agents/debugger.md) |
| Technical Docs | `Documentation Engineer` | [`.agents/documentation.md`](../../.agents/documentation.md) |
| CI/CD & Infrastructure | `Deployment Engineer` | [`.agents/deployment.md`](../../.agents/deployment.md) |

### Stage 8: Skill Assignment

Map every task unit to reusable capability packages from [`skills/`](../../skills/):

| Task Objective | Bound Skill Package |
| :--- | :--- |
| Pre-implementation Plan | [`skills/planning`](../../skills/planning/SKILL.md) |
| Schema & ADR Design | [`skills/architecture`](../../skills/architecture/SKILL.md) |
| Defect Fix & Tests | [`skills/debugging`](../../skills/debugging/SKILL.md) |
| Pre-commit Audit | [`skills/code-review`](../../skills/code-review/SKILL.md) |
| Docs & Changelog | [`skills/documentation`](../../skills/documentation/SKILL.md) |
| Version Control | [`skills/git-operations`](../../skills/git-operations/SKILL.md) |

### Stage 9: Workflow Selection

Bind the top-level execution playbook from [`workflows/`](../../workflows/):

- Project Initialisation $\rightarrow$ [`workflows/create-project.md`](../../workflows/create-project.md)
- Feature Increments $\rightarrow$ [`workflows/improve-project.md`](../../workflows/improve-project.md)
- Rapid Prototype $\rightarrow$ [`workflows/hackathon.md`](../../workflows/hackathon.md)

### Stage 10: Human Review Gates

Enforce mandatory human approval checkpoints per [`AGENTS.md`](../../AGENTS.md) §4 & §14:

1. **Planning Approval Gate**: Human operator must explicitly approve `implementation_plan.md` before any directory or file creation.
2. **Architecture Approval Gate**: Human operator must approve structural ADRs or breaking interface schema choices.
3. **Scaffolding Execution Gate**: Human operator must confirm execution of terminal commands or template interpolation.
4. **Deployment Gate**: Human operator must approve production release manifests or CI deployment workflows.

---

## 3. Subsystem Integration Map

The Project Generator links directly with all core repository subsystems:

- **Orchestration Router** ([`docs/architecture/orchestration-router.md`](orchestration-router.md)): Executes Vectors 1–8 during Stage 1 through Stage 9.
- **AI Roles** ([`.agents/`](../../.agents/)): Assigns specialized role contracts during Stage 7.
- **Skills Engine** ([`skills/`](../../skills/)): Binds universal engineering skills during Stage 8.
- **Workflows** ([`workflows/`](../../workflows/)): Invokes playbooks during Stage 9.
- **Templates** ([`templates/`](../../templates/)): Supplies scaffolding blueprints during Stage 4.
- **Memory** ([`memory/strategy.md`](../../memory/strategy.md)): Ingests prior context and updates `.jai/memory.md` upon project initialisation.
- **Rules** ([`rules/engineering.md`](../../rules/engineering.md)): Enforces quality standards, security guardrails, and review checklists throughout all stages.

---

## 4. Extensibility & Future-Proofing

- **Additive Archetypes**: Adding new project classifications (e.g., WebAssembly modules, browser extensions) requires adding a category mapping without changing the 10-stage pipeline.
- **Technology Independence**: Technology recommendations in Stage 4 remain vendor-neutral and pluggable based on project classification.
- **Seamless Single/Multi-Agent Scaling**: The pipeline operates identically in Single-Agent Mode A (sequential role assumption) and Multi-Agent Mode B (subagent delegation).
