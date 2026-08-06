# Prompt Engine Architecture

> **Architecture specification for prompt composition, context injection, template validation, role prompts, and deterministic prompt assembly in JAI AI Development OS.**

---

## 1. Executive Summary & Purpose

The **Prompt Engine** is the prompt composition, context injection, and persona control plane of **JAI AI Development OS**.

While previous subsystems defined *who acts* ([`.agents/`](../../.agents/)), *what rules apply* ([`rules/engineering.md`](../../rules/engineering.md)), *what capabilities are bound* ([`skills/`](../../skills/)), *how tasks execute* ([`docs/architecture/execution-engine.md`](execution-engine.md)), and *what memory is retrieved* ([`docs/architecture/memory-engine.md`](memory-engine.md)), the Prompt Engine governs **how instructions and context are deterministically assembled into the final prompt stack** sent to Large Language Models (LLMs).

The Prompt Engine treats prompts as first-class, versioned engineering artifacts: it enforces **schema validation**, **parameter resolution**, **inheritance rules**, **context injection**, **failure handling**, and **vendor neutrality** across single-agent and multi-agent execution environments.

---

## 2. The 6-Stage Prompt Lifecycle

Every prompt template and assembled prompt stack transitions through a deterministic 6-stage lifecycle:

```mermaid
graph TD
    S1[1. Draft Stage] --> S2[2. Validate Stage]
    S2 --> S3[3. Assemble Stage]
    S4[4. Execute Stage]
    S3 --> S4
    S4 --> S5[5. Review Stage]
    S5 --> S6[6. Archive Stage]
```

### Stage Definitions

1. **Draft Stage**: Authored as a structured Markdown file with YAML frontmatter metadata and documented `{{variable}}` placeholders.
2. **Validate Stage**: Validated against [`prompts/prompt.schema.json`](../../prompts/prompt.schema.json) for parameter completeness, syntax correctness, and length bounds.
3. **Assemble Stage**: Staggered into the 4-Tier Prompt Hierarchy (Section 3), resolving inheritance and injecting context from the Memory Engine.
4. **Execute Stage**: Transmitted via MCP transport or direct API layer to the target LLM provider runtime.
5. **Review Stage**: Trajectory output evaluated against quality checklists ([`rules/engineering.md`](../../rules/engineering.md) §10).
6. **Archive Stage**: Retained as a versioned baseline in `prompts/` (e.g., Semantic Version `v1.0.0`).

---

## 3. The 4-Tier Prompt Hierarchy

Prompts are organized into a 4-tier stack order. When assembling context, layers are stacked sequentially from base system behavior down to task parameters:

```text
+-----------------------------------------------------------------------+
| TIER 1: SYSTEM PROMPT                                                 |
| Global OS operating rules, philosophy (JAI.md) & safety boundaries    |
| File: prompts/system/system.md                                        |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 2: ROLE PROMPT                                                   |
| Persona, mission, outputs & constraints for the 11 AI Roles           |
| Files: prompts/roles/<role>.md                                        |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 3: WORKFLOW PROMPT                                               |
| Playbook-specific execution phase & step instructions                 |
| Files: prompts/workflows/<workflow>.md                                |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 4: TASK PROMPT                                                   |
| Parameterized prompt template with resolved {{variable}} context      |
| Files: prompts/templates/<template>.md                                |
+-----------------------------------------------------------------------+
```

### Prompt Layer Comparison

| Tier Layer | Purpose | Target File Location | Update Frequency |
| :--- | :--- | :--- | :--- |
| `System Prompt` | Baseline AI OS governance & safety. | [`prompts/system/system.md`](../../prompts/system/system.md) | Immutable / Core Releases |
| `Role Prompt` | Role persona behavior for 11 AI Roles. | [`prompts/roles/*.md`](../../prompts/roles/) | Subsystem Releases |
| `Workflow Prompt` | Playbook phase & step guidance. | [`prompts/workflows/*.md`](../../prompts/workflows/) | Playbook Updates |
| `Task Prompt` | Task unit inputs & `{{variable}}` payloads. | [`prompts/templates/*.md`](../../prompts/templates/) | Per Task Execution |

---

## 4. Deterministic Prompt Assembly Pipeline

To guarantee reproducible, non-probabilistic prompt generation, the Prompt Engine enforces a deterministic assembly pipeline:

$$\text{Assembled Prompt Stack} = \text{System} + \text{Role} + \text{Workflow} + \text{Task}(\text{ResolvedVariables}) + \text{InjectedMemory}$$

```text
+-----------------------------------------------------------------------+
|                       PROMPT ASSEMBLY PIPELINE                        |
+-----------------------------------------------------------------------+
| Step 1: Base System Load | Ingest prompts/system/system.md           |
| Step 2: Role Selection   | Append matching prompts/roles/<role>.md    |
| Step 3: Workflow Binding | Append prompts/workflows/<workflow>.md     |
| Step 4: Variable Resolve | Substitute {{variable}} placeholders       |
| Step 5: Memory Inject    | Append 8-Domain Memory context (Tier 1-4)  |
| Step 6: Final Validation | Check total token budget & schema rules    |
+-----------------------------------------------------------------------+
```

---

## 5. Variable Resolution & Parameter Schema

All parameterized prompt templates in `prompts/templates/` and `prompts/workflows/` declare strict `{{variable}}` schemas in their YAML frontmatter:

### Example Template Variable Declaration

```yaml
---
id: task-execution-v1
name: Task Execution Template
version: 1.0.0
type: template
description: Standard parameterized template for atomic task units
variables:
  task_id: { type: string, required: true, description: "Unique task identifier" }
  task_title: { type: string, required: true, description: "Task summary title" }
  assigned_role: { type: string, required: true, description: "Assigned AI role" }
  prerequisites: { type: array, required: false, default: [] }
  context_payload: { type: string, required: true, description: "Assembled memory payload" }
---
```

### Resolution Logic & Fallbacks

1. **Match Required Variables**: Verify that all parameters marked `required: true` are present in the task input payload.
2. **Apply Defaults**: If a non-required variable is missing, substitute its declared `default` value.
3. **Missing Variable Handling**: If a `required: true` parameter is missing, halt assembly, trigger a `PROMPT_VARIABLE_MISSING_ERROR`, and escalate to the Orchestration Engine.

---

## 6. Prompt Inheritance & Overrides

Prompt templates support single-parent inheritance to prevent documentation duplication:

- **Inheritance Syntax**: Declared via `extends: "parent-template-id"` in YAML frontmatter.
- **Override Rules**:
  - Child templates inherit all sections from the parent template by default.
  - Defining a matching section header (e.g., `## Output Format`) in a child template overrides the parent section entirely.
  - Variable schemas merge: child variable declarations append to or override parent variables.

---

## 7. Context Injection Pipeline

Context retrieved from the Memory Engine ([`docs/architecture/memory-engine.md`](memory-engine.md)) is injected into the assembled prompt stack under strict size bounds:

1. **Retrieved Domains**: Read active `Project`, `Architecture`, `Decision`, `Task`, `Bug`, `Dependency`, and `API` memory domains.
2. **Context Formatting**: Format memory records into standardized Markdown blocks:

   ```markdown
   ## Injected Project Memory
   - Stack: FastAPI / React / PostgreSQL
   - Active Milestone: M2 Core APIs

   ## Injected Architecture Context
   - Relevant ADR: docs/adr/0002-json-schema-for-skill-contracts.md
   ```

3. **Context Scrubbing**: Scrub all credentials, passwords, PII, and API keys prior to final prompt concatenation.

---

## 8. Prompt Validation Rules

Before an assembled prompt stack is dispatched to an LLM provider, it must pass 4 validation rules:

1. **Schema Compliance**: Frontmatter metadata conforms to [`prompts/prompt.schema.json`](../../prompts/prompt.schema.json).
2. **Unresolved Placeholder Audit**: Regex scan (`/\{\{[a-zA-Z0-9_]+\}\}/`) must yield zero remaining un-substituted placeholders.
3. **Role Boundary Audit**: Ensure prompt instructions do not violate forbidden actions declared in the active role contract ([`.agents/`](../../.agents/)).
4. **Token Length Bounds**: Total character and token count must remain within 80% of the target LLM provider's maximum context window.

---

## 9. Failure Handling & Fallback Strategy

When prompt assembly or execution fails, the Prompt Engine applies a 3-tier fallback strategy:

```text
                      +-----------------------------------+
                      |       PROMPT FAILURE DETECTED     |
                      +-----------------------------------+
                                        |
                 +----------------------+----------------------+
                 |                                             |
       Validation/Variable Error                      Model Context Overflow
                 v                                             v
+---------------------------------+           +---------------------------------+
|      HALT & REPORT ERROR        |           |       CONTEXT TRUNCATION        |
| - Fail fast with error code     |           | - Truncate oldest memory logs   |
| - Request missing parameter     |           | - Re-validate token bounds      |
+---------------------------------+           +---------------------------------+
                                                               |
                                                   Repeated Execution Error
                                                               v
                                              +---------------------------------+
                                              |       FALLBACK TO BASE AGENT    |
                                              | - Fallback to System + Base Role|
                                              +---------------------------------+
```

---

## 10. Future Compatibility with LLM Providers

The Prompt Engine is completely model-agnostic and vendor-neutral:

- **Format Standardization**: Prompts are stored as plain Markdown (`.md`) and standard JSON Schema (`.json`), avoiding proprietary XML tags or model-specific extensions.
- **Provider Adapters**: Provider-specific formatting (e.g., Anthropic `system` blocks, OpenAI `messages` arrays, Gemini `systemInstruction`) is handled at the MCP transport layer, keeping the `prompts/` repository clean and vendor-neutral.
