# Coding Standards

> **Technical coding standards, formatting philosophy, Clean Architecture, SOLID design principles, and error handling rules for JAI AI Development OS.**
> Operates in accordance with the [Standards Engine Architecture](../docs/architecture/standards-engine.md).

---

## 1. Formatting Philosophy

Software produced in this repository must prioritize **readability, predictability, and automated linting**:

- **Automated Formatting**: All source files must pass automated linter and formatter checks cleanly without manual override flags.
- **Consistent Indentation**: Use 2 spaces for Markdown, YAML, HTML, CSS, JSON, and JavaScript/TypeScript; 4 spaces for Python. Zero hard tab characters.
- **Line Length Bounds**: Keep code lines within 100 characters to prevent horizontal scrolling in standard editor splits.
- **Trailing Whitespace**: Zero trailing whitespace on any line. Files must end with a single trailing newline.

---

## 2. Clean Architecture & Layer Separation

Code bases must enforce clear separation of concerns across 4 logical architecture layers:

```text
+-----------------------------------------------------------------------+
| LAYER 1: PRESENTATION & UI                                            |
| Client components, CLI interfaces, web controllers & HTTP routes      |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| LAYER 2: APPLICATION SERVICES                                         |
| Use case orchestrators, workflow coordinators & DTO mapping           |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| LAYER 3: DOMAIN LOGIC                                                 |
| Entities, business rules, domain events & core calculations           |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| LAYER 4: INFRASTRUCTURE & ADAPTERS                                    |
| Database persistence, external API clients, MCP tool adapters         |
+-----------------------------------------------------------------------+
```

---

## 3. SOLID Design Principles

All object-oriented and functional module structures must comply with SOLID principles:

- **Single Responsibility Principle (SRP)**: A module or class must have one, and only one, reason to change.
- **Open/Closed Principle (OCP)**: Code entities must be open for extension, but closed for modification. Use interfaces and strategy patterns.
- **Liskov Substitution Principle (LSP)**: Derived classes or subtype modules must be completely substitutable for their base types.
- **Interface Segregation Principle (ISP)**: Clients must not be forced to depend on methods they do not use. Keep interfaces small and domain-focused.
- **Dependency Inversion Principle (DIP)**: High-level modules must not depend on low-level modules; both must depend on abstract interfaces.

---

## 4. Dependency Rules & Module Boundaries

- **Inward Dependency Direction**: Dependencies must point inward toward the Domain layer. Infrastructure and UI layers depend on Domain contracts, never vice versa.
- **Explicit Imports**: Use explicit named imports. Wildcard or namespace imports (`import * as ...`) are forbidden unless strictly required by a language parser.
- **Zero Circular Dependencies**: Circular imports across modules are hard errors. Refactor shared types into a decoupled contract interface.

---

## 5. Commenting & Documentation Philosophy

- **Self-Documenting Code First**: Express intent through clear variable names and function signatures before writing comments.
- **Document "Why", Not "What"**: Inline comments must explain complex domain decisions, non-obvious algorithms, or trade-offs — not restate what the code does.
- **Public API Docstrings**: Every public function, class, and exported module must include structured JSDoc, Python docstrings, or equivalent header comments documenting inputs, outputs, and thrown exceptions.

---

## 6. Defensive Error Handling & Exception Guardrails

- **Zero Swallowed Exceptions**: Never use silent `catch (e) {}` or `except: pass` blocks. Catch specific exception types, log errors, and handle or rethrow cleanly.
- **Fail Fast & Validate Inputs**: Validate all function arguments and boundary inputs at runtime. Raise explicit validation errors immediately if invariants fail.
- **Typed Error Hierarchy**: Define domain-specific error classes (e.g., `ValidationError`, `NotFoundError`, `AuthorizationError`) rather than throwing generic strings or untyped errors.
