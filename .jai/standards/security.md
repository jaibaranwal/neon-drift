# Security Standards

> **Security guardrails, secret management, OWASP alignment, least privilege permission tiers, and input validation standards for JAI AI Development OS.**
> Operates in accordance with the [Standards Engine Architecture](../docs/architecture/standards-engine.md).

---

## 1. Secret Handling & Zero Credential Leaks

- **Zero Hardcoded Secrets**: Passwords, API keys, private keys, access tokens, and bearer tokens MUST NEVER be committed to version control or hardcoded in source files, prompts, or tests.
- **Environment Variables Only**: Read secrets exclusively from system environment variables (`.env`) via standard runtime configuration loaders.
- **Git Safety Check**: Pre-commit reviews ([`skills/code-review`](../skills/code-review/SKILL.md)) must scan staged files using secret detection regexes before committing.

---

## 2. Environment Variables & Configuration Hygiene

- **`.env.example` Templates**: Every repository requiring environment configuration must provide a sanitized `.env.example` file documenting variable keys and mock values.
- **Strict Configuration Schema**: Validate all environment variables at application startup using typed configuration schemas. Fail fast if required keys are missing.

---

## 3. Dependency Hygiene & Vulnerability Scanning

- **Pin Exact Dependencies**: Pin exact package versions or tight semver bounds in lockfiles (`package-lock.json`, `poetry.lock`, `Pipfile.lock`).
- **Automated Audit Scans**: CI pipelines must run automated vulnerability scans (`npm audit`, `pip-audit`, Trivy) on every pull request.
- **Zero Critical Vulnerabilities**: Merging code with unresolved Critical or High severity CVE vulnerabilities is strictly forbidden.

---

## 4. Least Privilege Access Control

- **MCP Permission Tiers**: Enforce least privilege access for all tool servers per the 4-tier permission model in [`docs/architecture/mcp-framework.md`](../docs/architecture/mcp-framework.md) (`read-only`, `write-workspace`, `execute-command`, `admin-system`).
- **Filesystem Sandboxing**: Limit local file system operations strictly to the target workspace root directory. Accessing `/tmp`, system roots, or parent directories outside the workspace is forbidden.

---

## 5. Input Sanitization & OWASP Top 10 Mindset

All software generated within the OS must be authored with an OWASP Top 10 defensive mindset:

- **Injection Defense (SQL/Command/HTML)**: Never construct SQL queries or shell commands via raw string concatenation. Use parameterized queries, ORMs, and structured command arguments.
- **Cross-Site Scripting (XSS)**: Escape all user-rendered content in UI components. Sanitize untrusted HTML inputs before rendering.
- **Broken Access Control**: Enforce server-side authorization checks on every endpoint. Never rely on client-side UI flags for security enforcement.
- **Security Misconfiguration**: Disable debug modes, stack trace rendering to clients, and default admin credentials in production builds.

---

## 6. Security Audit & Incident Escalation

- **Security Review Check**: The `Reviewer` role must explicitly audit diffs for security violations during Quality Gate 4 (`Review Passed`).
- **Immediate Escalation**: If a secret leak or critical vulnerability is detected, immediately halt execution, log an emergency security report, and escalate to the human operator per [`AGENTS.md`](../AGENTS.md) §14.
