# MCP — Model Context Protocol

> **Specification and tool registry for Model Context Protocol (MCP) integrations in JAI AI Development OS.**
> Operates in accordance with the [MCP Framework Architecture](../docs/architecture/mcp-framework.md).

---

## Purpose

MCP is the open protocol layer connecting AI roles to external filesystem tools, version control APIs, browser automation, documentation lookup, and reasoning engines.

This directory contains the master tool registry ([`registry.json`](registry.json)), formal server definition schema ([`server.schema.json`](server.schema.json)), and individual MCP server manifests in [`servers/`](servers/).

---

## Architecture & Framework Specification

All MCP operations, selection rules, 7-stage invocation lifecycles, and 4-tier security boundaries are governed by:

- [`docs/architecture/mcp-framework.md`](../docs/architecture/mcp-framework.md)

---

## Registered Core MCP Servers

The repository registers 5 core initial MCP categories:

```text
mcp/
├── README.md                 # This file
├── registry.json             # Master index of registered MCP servers
├── server.schema.json        # JSON Schema (Draft 2020-12) validating server manifests
└── servers/
    ├── filesystem.json       # Local workspace file viewing, regex searching & writing
    ├── github.json           # GitHub issues, pull requests, git diffs & workflows
    ├── playwright.json       # Browser automation, UI testing, DOM audit & screenshots
    ├── context7.json         # Documentation lookup, codebase knowledge & search
    └── sequential-thinking.json # Multi-step reasoning & problem decomposition
```

---

## Operating Principles

- **Protocol Compliance**: All server manifests conform to standard JSON-RPC 2.0 MCP protocol specifications.
- **Least Privilege Permission Tiers**: Every server enforces explicit permission levels (`read-only`, `write-workspace`, `execute-command`, `admin-system`).
- **Secret Hygiene**: Zero credentials hardcoded in manifests; all secrets read from system environment variables (`.env`).
- **Vendor Neutrality**: Tool parameters use standard JSON Schema without model-specific extensions.

---

## Relationship to Other Subsystems

- **[`docs/architecture/orchestration-router.md`](../docs/architecture/orchestration-router.md)** — Vector 6 (MCP Tool Binding) selects servers from [`registry.json`](registry.json).
- **[`skills/`](../skills/README.md)** — Skills invoke registered MCP tools as their external execution boundary.
- **[`rules/engineering.md`](../rules/engineering.md)** — Permission boundaries and safety rules constrain MCP tool execution.
