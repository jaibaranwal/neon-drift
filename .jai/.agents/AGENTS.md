# Workspace Role Index — JAI AI Development OS

This workspace operates under the **JAI AI Development OS** framework. All AI agents working in this repository must comply with the primary operating manual ([`AGENTS.md`](../AGENTS.md)) and the [Orchestration Engine Architecture](../docs/architecture/orchestration-engine.md).

---

## Role Definitions Index

Every AI Role in this repository is defined by a standardized contract outlining its mission, responsibilities, activation conditions, inputs, outputs, deliverables, success criteria, forbidden actions, and handoff rules:

- [`project-manager.md`](project-manager.md) — Requirements definition, scope management, task decomposition
- [`planner.md`](planner.md) — Implementation planning, dependency mapping, risk analysis
- [`architect.md`](architect.md) — System design, API contract, data model governance
- [`frontend.md`](frontend.md) — Client UI, user experience, accessibility implementation
- [`backend.md`](backend.md) — Server-side logic, API, database implementation
- [`ai-ml.md`](ai-ml.md) — Prompt engineering, agent logic, skill authoring, MCP integration
- [`reviewer.md`](reviewer.md) — Code quality, standards compliance, security, test verification
- [`debugger.md`](debugger.md) — Defect isolation, root cause analysis, regression-proof resolution
- [`documentation.md`](documentation.md) — Technical documentation, ADR, user guide, changelog maintenance
- [`deployment.md`](deployment.md) — CI/CD pipeline, containerization, environment release management
- [`researcher.md`](researcher.md) — Technical spike, technology evaluation, trade-off analysis

---

## Core Mandates for AI Agents

1. **Primary Operating Manual**: Read [`AGENTS.md`](../AGENTS.md) before starting any non-trivial task.
2. **Orchestration Architecture**: Follow the 10 execution lifecycles in [`docs/architecture/orchestration-engine.md`](../docs/architecture/orchestration-engine.md) and routing in [`docs/architecture/orchestration-router.md`](../docs/architecture/orchestration-router.md).
3. **Engineering Philosophy**: Follow the core principles established in [`JAI.md`](../JAI.md).
4. **Engineering Rules**: Enforce the coding, Git, security, and verification rules in [`rules/engineering.md`](../rules/engineering.md).
5. **Planning Protocol**: Any task affecting $>3$ files, adding a new subsystem, or altering an API contract requires an approved `implementation_plan.md` prior to code modifications.
6. **No Absolute Links**: Maintain relative markdown links across all documentation. Never commit absolute `file://` URIs.
