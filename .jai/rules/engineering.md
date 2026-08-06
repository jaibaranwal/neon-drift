# Engineering Rules & Guidelines

> **Mandatory engineering rules, AI execution guidelines, coding standards, and review processes for the JAI AI Development OS repository.**

---

## 1. Architectural Philosophy Alignment

All software engineering activities within this repository must strictly align with the core philosophy established in [`JAI.md`](../JAI.md):

1. **Vendor Neutrality**: Design components to be model-agnostic and provider-neutral. Never introduce hard dependencies on specific LLM vendors, cloud providers, or proprietary agent frameworks without an explicit abstraction layer.
2. **Modular Architecture**: Enforce strict separation of concerns across `memory`, `workflows`, `rules`, `standards`, `skills`, `prompts`, `templates`, `automation`, `mcp`, `docs`, and `examples`. Components must communicate through explicit, versioned contracts.
3. **Deterministic Governance & Safety**: Prioritize safety guardrails and deterministic validation over stochastic heuristics. Destructive or high-impact operations require explicit user approval.
4. **Protocol Standardization**: Adhere to Model Context Protocol (MCP) standards for external tool bindings, context retrieval, and resource access.
5. **Developer Experience & Best Practices**: Maintain high engineering standards, clear documentation, complete test suites, and transparent audit logging.

---

## 2. AI Engineering Principles

When developing, maintaining, or delegating tasks to AI agents within JAI AI Development OS, the following principles are strictly enforced:

* **Human-in-the-Loop Safeguards**: AI agents must request explicit authorization before running irreversible commands (e.g., database truncation, cloud resource deletion, forced branch pushes, or production deployment).
* **Deterministic Verification over Assumption**: Agents and developers must never assume code works simply because it compiles or runs without immediate errors. All changes require empirical runtime verification (e.g., test suite execution, log inspection).
* **Contract-Driven Interfaces**: Define inputs, outputs, preconditions, and postconditions using formal schemas (JSON Schema, OpenAPI, or TypeScript interfaces).
* **Context Hygiene**: Keep context windows clean and token budgets optimized. Avoid polluting agent contexts with unnecessary file dumps or massive un-indexed output logs.
* **Auditability & Trajectory Logging**: All AI execution runs, tool invocations, and automated code transformations must produce auditable telemetry and trajectory logs in `workflows/` or `memory/`.

---

## 3. Planning Before Implementation

Complex architectural changes, feature additions, or multi-step refactoring tasks must follow a strict **Research $\rightarrow$ Plan $\rightarrow$ Approve $\rightarrow$ Execute $\rightarrow$ Verify** lifecycle.

### 3.1 Research & Discovery Phase

* Thoroughly inspect existing code, schemas, and dependencies before proposing edits.
* Do **NOT** make source code modifications or run destructive state-mutating commands during the research phase.
* Identify all impacted components, API contracts, and downstream dependencies.

### 3.2 Written Implementation Plan

* For non-trivial tasks, draft or update an `implementation_plan.md` outlining:
  * **Goal & Context**: Problem definition and scope.
  * **Proposed Changes**: Breakdown of modified (`[MODIFY]`), new (`[NEW]`), or deleted (`[DELETE]`) files grouped by component.
  * **Breaking Changes & Risks**: Highlight critical items using alert callouts.
  * **Verification Plan**: Step-by-step automated test commands and manual verification procedures.

### 3.3 Explicit Approval & Controlled Execution

* Wait for explicit user review and approval of the plan before starting code edits.
* If unforeseen edge cases or architectural conflicts arise during execution, halt and update the implementation plan before proceeding further.

---

## 4. Coding Standards

### 4.1 General Code Quality

* **Readability & Self-Documentation**: Write clear, self-explanatory code with meaningful variable and function names.
* **Type Safety**: Use strict typing systems (e.g., TypeScript strict mode, Python type hints, Rust/Go strong types). Avoid unsafe type escape hatches (e.g., `any`, `interface{}`).
* **Modular Separation**: Limit module responsibilities according to the Single Responsibility Principle (SRP). Functions should be small, focused, and pure where possible.
* **Zero Hardcoded Secrets or Magic Constants**: Extract all configurable values, layout offsets, and thresholds into named constants, configuration schemas, or environment variables.

### 4.2 Error Handling & Resilience

* **Fail Fast & Explicitly**: Throw descriptive, typed errors near the source of failure. Include structured error metadata.
* **No Symptom Masking**: Never swallow exceptions silently, return dummy fallbacks, comment out broken assertions, or mask runtime errors with empty `catch` blocks.
* **Resource Cleanup**: Ensure all file handles, network sockets, background subprocesses, and database connections are safely closed in `finally` blocks or via context managers.

---

## 5. Git & Version Control Conventions

### 5.1 Branching Strategy

* Maintain a clean, protected `main` branch.
* Name feature and fix branches using descriptive prefixes:
  * `feature/<short-description>` (e.g., `feature/mcp-schema-validator`)
  * `bugfix/<short-description>` (e.g., `bugfix/memory-leak-fix`)
  * `docs/<short-description>` (e.g., `docs/update-engineering-rules`)
  * `chore/<short-description>` (e.g., `chore/bump-dependencies`)

### 5.2 Commit Message Standard

All commits must follow the **Conventional Commits** specification:

```text
<type>(<scope>): <short summary>
```

* **Types**:
  * `feat`: A new feature or capability.
  * `fix`: A bug fix.
  * `docs`: Documentation updates only.
  * `style`: Formatting, missing semi-colons, whitespace changes.
  * `refactor`: Code change that neither fixes a bug nor adds a feature.
  * `test`: Adding missing tests or correcting existing tests.
  * `chore`: Maintenance tasks, dependency updates, build config changes.

* **Commit Message Rules**:
  * Write summaries in the imperative, present tense (e.g., `feat(mcp): add transport schema validator`).
  * Keep commits **atomic**: Each commit should represent one logical, testable unit of work.

---

## 6. Testing Requirements

### 6.1 Verification Imperative

No task or code modification is considered complete until verified against automated test suites or concrete empirical log evidence.

### 6.2 Test Coverage Expectations

* **Unit Tests**: Test individual functions and classes in isolation. Mock external network and system dependencies.
* **Integration Tests**: Verify end-to-end communication across module contracts (e.g., `skills/` interacting with `mcp/`).
* **Schema Validation Tests**: Ensure all JSON/YAML definitions (prompts, workflows, rules, MCP configs) pass strict JSON Schema validation.

### 6.3 Test Maintenance Rules

* Never disable, delete, or comment out failing tests to make a build pass. Fix the underlying root cause.
* When adding a new feature or fixing a bug, write corresponding regression tests that prove the fix or feature works.

---

## 7. Documentation Standards

* **GitHub Flavored Markdown (GFM)**: All documentation files must use valid Markdown syntax.
* **Single Source of Truth**: Keep documentation co-located with code to prevent doc drift. Update `README.md` files whenever folder contracts or subcomponents change.
* **Architectural Decision Records (ADRs)**: Document significant architectural choices in [`docs/adr/`](../docs/) using the standard ADR template (Context, Decision, Consequences).
* **Relative Links**: When referencing files in documentation or pull requests, use relative markdown links so they render correctly on GitHub (e.g., `[JAI.md](../JAI.md)`).

---

## 8. Security Practices

* **Accidental Data Loss Prevention**: Proactively block commands that result in unrecoverable data loss (e.g., `rm -rf /`, `DROP DATABASE`, `git push --force main`) unless explicitly confirmed by a human operator.
* **Secret Hygiene**: Never commit API keys, private tokens, certificates, or credentials to version control. Use `.gitignore` and secret scanners.
* **Least Privilege Access**: Restrict AI agents, MCP servers, and background scripts to the minimal set of file and network permissions necessary to execute the task.
* **Input Sanitization**: Validate and sanitize all external inputs, user prompts, and MCP tool arguments before processing or executing them in shell environments.

---

## 9. Performance Guidelines

* **Token & Memory Efficiency**: Minimize prompt overhead by leveraging concise prompt structures and caching static context where applicable.
* **Non-Blocking I/O**: Use asynchronous patterns (`async`/`await`, event loops, non-blocking streams) for all I/O-bound tool calls and network operations. Never block main UI threads or single-threaded event dispatchers.
* **Dynamic Offsets & Math**: Calculate layout heights, buffer sizes, and pagination limits dynamically. Avoid arbitrary static offsets or hardcoded numbers.
* **Resource Monitoring**: Benchmark expensive workflow pipelines to prevent memory leaks and excessive CPU usage.

---

## 10. Engineering Review Checklist

Before submitting code, opening a Pull Request, or completing an AI agent trajectory, verify that every item on this checklist is satisfied:

```markdown
### Pre-Implementation & Architecture
- [ ] Task was thoroughly researched without making premature code changes.
- [ ] Implementation plan was drafted, reviewed, and approved for complex changes.
- [ ] Changes adhere to JAI.md philosophy (vendor-neutral, modular, secure).

### Code Quality & Security
- [ ] Code is cleanly structured, strictly typed, and self-documenting.
- [ ] Zero swallowed exceptions, dummy fallbacks, or hidden errors.
- [ ] No hardcoded secrets, credentials, magic constants, or static layout math.
- [ ] Security guardrails and least-privilege permissions are preserved.

### Testing & Empirical Verification
- [ ] Unit/Integration/Schema tests were run and passed cleanly.
- [ ] Concrete log/terminal output proves the code works in runtime.
- [ ] No failing tests were commented out or deleted.

### Documentation & Git Hygiene
- [ ] Relevant README.md files and technical docs were updated.
- [ ] Commit messages follow the Conventional Commits specification.
- [ ] Changes are isolated to requested scope without unintended side-effects.
```
