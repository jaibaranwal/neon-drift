# MCP Framework Architecture

> **Architecture specification for the Model Context Protocol (MCP) framework, tool registry, selection engine, and security boundaries in JAI AI Development OS.**

---

## 1. Executive Summary & Purpose

The **Model Context Protocol (MCP) Framework** defines how **JAI AI Development OS** discovers, registers, selects, authorizes, invokes, and manages external MCP servers and tools.

MCP provides an open, vendor-neutral interface standard that bridges AI agents (roles) with external runtime capabilities such as filesystem inspection, version control APIs, browser automation, documentation lookup, and multi-step reasoning models.

The MCP Framework operates strictly as a declarative control plane and tool binding protocol: it enforces **least privilege permission boundaries**, **deterministic tool selection**, **schema-validated invocations**, and **audit logging** across both Single-Agent Mode A and Multi-Agent Mode B environments without requiring application code changes.

---

## 2. The 8-Stage MCP Lifecycle

Every MCP server and tool integration operates through an 8-stage deterministic lifecycle:

```mermaid
graph TD
    S1[1. Discovery Stage] --> S2[2. Registration Stage]
    S2 --> S3[3. Capability Description Stage]
    S3 --> S4[4. Availability Verification Stage]
    S4 --> S5[5. Deterministic Selection Stage]
    S5 --> S6[6. Invocation Stage]
    S6 --> S7[7. Response & Error Handling Stage]
    S7 --> S8[8. De-registration Stage]
```

### Stage 1: Discovery Stage

- Locate server definition files in `mcp/servers/` and index entries in `mcp/registry.json`.
- Scan environment variables (`.env`) for required external API credentials.

### Stage 2: Registration Stage

- Validate server definition files against `mcp/server.schema.json`.
- Register valid server metadata, transport type (`stdio`, `sse`, `http`), priority, and permission requirements into the in-memory registry.

### Stage 3: Capability Description Stage

- Ingest declared tool schemas (`inputSchema`, `outputSchema`, parameters, descriptions).
- Expose standardized tool signatures to AI roles and skills.

### Stage 4: Availability Verification Stage

- Check server runtime health (`active`, `degraded`, `disabled`).
- Confirm command availability on system PATH or stdio endpoint before execution.

### Stage 5: Deterministic Selection Stage

- Evaluate requested task category against the 6-parameter Selection Engine (Section 4).
- Bind matching MCP server tools to active AI Role context.

### Stage 6: Invocation Stage

- Prepare parameters, validate against JSON Schema, enforce permission level, check human approval gate if destructive, and dispatch payload across transport channel.

### Stage 7: Response & Error Handling Stage

- Validate return payload against tool output schema.
- Capture execution logs; apply max 2 transient retries on transport timeout or network fault.

### Stage 8: De-registration Stage

- Safely close stdio streams / HTTP sessions upon task completion or server disabling.

---

## 3. The MCP Master Registry

The MCP Framework relies on a lightweight, declarative registry architecture:

- **Schema Definition**: [`mcp/server.schema.json`](../../mcp/server.schema.json) defines the formal JSON Schema for all server definitions.
- **Master Registry Index**: [`mcp/registry.json`](../../mcp/registry.json) serves as the master catalog listing registered servers, priority rankings, permission levels, and availability statuses.
- **Server Definitions Directory**: [`mcp/servers/`](../../mcp/servers/) holds individual JSON server definition manifests.

### Extensibility Pattern

New MCP tools or servers are registered by adding a JSON manifest to `mcp/servers/` and an index entry to `mcp/registry.json`. The framework ingests new servers dynamically without code or core architecture modifications.

---

## 4. Deterministic MCP Selection Engine

To eliminate unpredictable tool selection, the MCP Framework applies a deterministic 6-parameter selection algorithm:

$$\text{Match Score} = \mathbf{CapabilityMatch} \times \mathbf{ContextMatch} \times \mathbf{PermissionGranted} \times \mathbf{AvailabilityState} \times \mathbf{PriorityWeight}$$

```text
+-----------------------------------------------------------------------+
|                       REQUESTED TOOL CAPABILITY                       |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                    DETERMINISTIC SELECTION ENGINE                     |
| 1. Capability Match      : Does server expose requested tool?         |
| 2. Execution Context     : Does task category match server scope?     |
| 3. Permission Level      : Is permission level authorized for task?   |
| 4. Availability Status   : Is server active and healthy?              |
| 5. Priority Weight       : Highest priority among matching candidates |
| 6. Approval Check        : Is human approval required & granted?       |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|                      SELECTED MCP SERVER & TOOL                       |
+-----------------------------------------------------------------------+
```

### Selection Rules Table

| Execution Category | Target Operation | Selected MCP Server Manifest | Permission Level |
| :--- | :--- | :--- | :--- |
| `new-project`, `improve`, `bug-fix` | Local file view, search, write | [`mcp/servers/filesystem.json`](../../mcp/servers/filesystem.json) | `write-workspace` |
| `improve`, `bug-fix`, `deploy` | Git status, commits, PRs, diffs | [`mcp/servers/github.json`](../../mcp/servers/github.json) | `execute-command` |
| `frontend`, `review` | Browser UI testing, DOM audit | [`mcp/servers/playwright.json`](../../mcp/servers/playwright.json) | `execute-command` |
| `research`, `docs` | Documentation lookup, semantic search | [`mcp/servers/context7.json`](../../mcp/servers/context7.json) | `read-only` |
| `planner`, `architect`, `debugger` | Multi-step reasoning & decomposition | [`mcp/servers/sequential-thinking.json`](../../mcp/servers/sequential-thinking.json) | `read-only` |

---

## 5. The 7-Stage Invocation Lifecycle

Every individual tool call executed via an MCP server follows 7 sequential steps:

1. **Request Preparation**: Ingest tool call name and raw argument payload.
2. **Parameter Validation**: Validate parameters against the tool's JSON Schema (`inputSchema`). Reject malformed arguments prior to transport dispatch.
3. **Permission Check**: Verify that the active role possesses authorization for the server's declared `permission_level`.
4. **Transport Execution**: Serialize request into standard JSON-RPC 2.0 payload and transmit via configured transport (`stdio`, `sse`, `http`).
5. **Response Validation**: Parse response payload and validate against output schema.
6. **Failure Detection & Retry**:
   - Transport timeout / transient connection drop $\rightarrow$ Apply up to 2 retries with exponential backoff.
   - Schema validation error or execution error $\rightarrow$ Fail fast, return diagnostic payload to `Debugger` role.
7. **Completion Telemetry**: Record execution result, execution latency, and token usage into session memory.

---

## 6. Security Model & Permission Tiers

The MCP Security Model enforces strict least-privilege access and safety guardrails:

```text
+-----------------------------------------------------------------------+
|                        4-TIER PERMISSION MODEL                        |
+-----------------------------------------------------------------------+
| Level 1: read-only         | Context lookup, doc search, reasoning    |
| Level 2: write-workspace   | Create/modify files in workspace boundary|
| Level 3: execute-command   | Git commits, browser automation, scripts |
| Level 4: admin-system      | System config edits (Requires Approval)  |
+-----------------------------------------------------------------------+
```

### Security Guardrails

- **Least Privilege**: Servers are assigned the lowest permission tier required for their purpose.
- **Path Sandboxing**: `filesystem` MCP access is strictly restricted to the user workspace root. No access to `/tmp`, system roots, or parent directories outside the workspace.
- **Secret Hygiene**: Secrets, API keys, and access tokens must **never** be hardcoded in MCP manifests or logged in telemetry. All credentials must be read from system environment variables (`.env`).
- **Destructive Command Gate**: Tools executing destructive actions (permanent deletion, force-pushing, drop operations) require explicit human approval before execution per [`AGENTS.md`](../../AGENTS.md) §4 & §14.
- **Audit Logging**: All MCP invocations, arguments, permission checks, and execution status are recorded in session memory logs.

---

## 7. Initial Core MCP Categories Specification

The initial release of the MCP Framework specifies integration for 5 core server manifests:

1. **Filesystem Server** ([`mcp/servers/filesystem.json`](../../mcp/servers/filesystem.json)): Provides local workspace file viewing, regex searching, directory listing, and atomic file replacement.
2. **GitHub Server** ([`mcp/servers/github.json`](../../mcp/servers/github.json)): Provides GitHub API integration for searching repositories, inspecting issues/PRs, viewing diffs, and managing feature branches.
3. **Playwright Server** ([`mcp/servers/playwright.json`](../../mcp/servers/playwright.json)): Provides browser automation, page rendering, DOM element inspection, accessibility tree auditing, and visual screenshot capture.
4. **Context7 Server** ([`mcp/servers/context7.json`](../../mcp/servers/context7.json)): Provides semantic documentation lookup, codebase knowledge retrieval, and API reference extraction.
5. **Sequential Thinking Server** ([`mcp/servers/sequential-thinking.json`](../../mcp/servers/sequential-thinking.json)): Provides structured multi-step reasoning, hypothesis testing, task decomposition, and architectural trade-off evaluation.

---

## 8. Subsystem Integration Map

- **Orchestration Router** ([`docs/architecture/orchestration-router.md`](orchestration-router.md)): Integrates with Vector 6 (MCP Integration Binding).
- **AI Roles** ([`.agents/`](../../.agents/)): Binds specific MCP tools to role contracts based on permission tiers.
- **Skills Engine** ([`skills/`](../../skills/)): Skills consume MCP servers as their external execution boundary instead of calling APIs directly.
- **Execution Engine** ([`docs/architecture/execution-engine.md`](execution-engine.md)): Enforces Quality Gates and permission checks prior to MCP tool execution.
- **Project Generator** ([`docs/architecture/project-generator.md`](project-generator.md)): Selects required MCP servers during Stage 4 (Architecture Phase).
