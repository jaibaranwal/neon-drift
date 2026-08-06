# Testing Standards

> **Testing philosophy, unit testing, integration testing, end-to-end browser testing, coverage guidelines, and mandatory regression testing rules for JAI AI Development OS.**
> Operates in accordance with the [Standards Engine Architecture](../docs/architecture/standards-engine.md).

---

## 1. The Testing Pyramid Philosophy

Software generated in JAI AI Development OS must enforce a balanced testing pyramid:

```text
+-----------------------------------------------------------------------+
| E2E TESTS (10%)                                                       |
| Critical user flows, full browser automation & Playwright scenarios  |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| INTEGRATION TESTS (30%)                                               |
| API routes, database queries, MCP tool adapters & service boundaries  |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| UNIT TESTS (60%)                                                      |
| Pure functions, domain entities, utility helpers & state reducers     |
+-----------------------------------------------------------------------+
```

---

## 2. Unit Testing Standards

- **Isolation**: Unit tests must execute in total isolation without network, disk I/O, or database calls. Mock external dependencies using standard interface mocks.
- **Determinism**: Tests must be 100% deterministic — zero dependence on current clock time, random number generators, or network availability.
- **ARRANGE-ACT-ASSERT (AAA)**: Structure every test block into explicit Arrange, Act, and Assert phases.
- **Fast Execution**: Unit test suites must run in under 5 seconds locally.

---

## 3. Integration Testing Standards

- **Boundary Verification**: Test real integration points between application services, API controllers, database persistence adapters, and MCP servers.
- **Test Database Hygiene**: Integration tests interacting with databases must execute within an isolated test container or transaction that rolls back after test completion.
- **Contract Testing**: Validate HTTP endpoints and IPC messages against their declared OpenAPI or JSON Schemas.

---

## 4. End-to-End (E2E) Browser Testing Standards

- **Playwright Automation**: Use [`mcp/servers/playwright.json`](../mcp/servers/playwright.json) for cross-browser end-to-end visual and DOM assertion testing.
- **User-Centric Selectors**: Locate elements by accessible roles and text labels (`getByRole`, `getByText`) rather than fragile CSS selectors or XPaths.
- **Critical Path Coverage**: Focus E2E tests strictly on critical user journeys (authentication, project creation, core feature workflows).

---

## 5. Coverage Philosophy (Quality Over Metrics)

- **Meaningful Coverage Over Metric Chasing**: Tests are proof of contract correctness, not arbitrary code metrics to gamify.
- **Mandatory 80% Baseline**: New core application features must achieve a minimum of 80% line and branch coverage across domain logic layers.
- **Unhappy Path Testing**: Every public function must include tests for happy paths, boundary conditions, and explicit exception handling scenarios.

---

## 6. Mandatory Regression Testing Protocol

- **Test-First Defect Fixes**: When a defect or bug is reported, the `Debugger` role **MUST write a failing regression test capturing the exact failure condition BEFORE modifying source code**.
- **Atomic Regression Commit**: The bug fix and its accompanying regression test must be committed together in a single Conventional Commit (`fix(scope): ...`).
- **Zero Disabled Tests**: Disabling (`test.skip`), commenting out, or deleting a failing test to make a build pass is strictly forbidden.
