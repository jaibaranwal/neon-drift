# Naming Standards

> **Naming conventions for directories, files, code symbols, Git branches, and commit messages across JAI AI Development OS.**
> Operates in accordance with the [Standards Engine Architecture](../docs/architecture/standards-engine.md).

---

## 1. Directory & Folder Naming

- **Lowercase Kebab-Case**: All directory and package names must use lowercase kebab-case (e.g., `docs/architecture/`, `prompts/workflows/`, `mcp/servers/`).
- **Noun Plurals for Collections**: Use plural nouns for collection subdirectories (e.g., `skills/`, `workflows/`, `templates/`, `standards/`).

---

## 2. File Naming

- **Markdown Files**: Lowercase kebab-case with `.md` extension (e.g., `orchestration-router.md`, `project-generator.md`).
- **JSON & Schema Files**: Lowercase kebab-case with `.json` or `.schema.json` extension (e.g., `prompt.schema.json`, `sequential-thinking.json`).
- **Source Code Files**: Lowercase kebab-case or snake_case matching language conventions (e.g., `user-service.ts`, `task_runner.py`).

---

## 3. Code Symbol Naming

- **Classes, Interfaces & Types**: `PascalCase` (e.g., `OrchestrationEngine`, `TaskExecutionPayload`).
- **Functions & Methods**: `camelCase` in TypeScript/JavaScript; `snake_case` in Python (e.g., `calculateProgress()`, `resolve_dependencies()`).
- **Variables & Constants**:
  - Local variables: `camelCase` (TS/JS) or `snake_case` (Python).
  - Global constants: `UPPER_SNAKE_CASE` (e.g., `MAX_RETRY_ATTEMPTS`, `DEFAULT_TIMEOUT_MS`).
- **Boolean Variables**: Prefix with predicate verbs (e.g., `isReady`, `hasMore`, `canExecute`).

---

## 4. Git Branch Naming

Git feature and bugfix branches must follow structured prefix conventions:

```text
<category>/<short-description-slug>

Examples:
  feat/sprint-9-standards-engine
  fix/markdownlint-ci-config
  docs/update-memory-engine-diagram
  refactor/orchestration-router-cleaner
```

### Approved Branch Categories

- `feat/`: New feature, subsystem, or major capability.
- `fix/`: Bug fix or defect resolution.
- `docs/`: Documentation update only.
- `refactor/`: Code change that neither fixes a bug nor adds a feature.
- `ci/`: CI/CD pipeline or workflow changes.

---

## 5. Conventional Commit Message Standards

All Git commit messages must follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```text
<type>(<scope>): <short summary in imperative mood>

[optional body providing technical context]
```

### Examples

- `feat(standards): add standards engine architecture specification`
- `fix(ci): fix markdownlint config loading in github workflow`
- `docs(memory): update memory engine data flow diagram`

### Approved Commit Types

- `feat`: A new feature or subsystem component.
- `fix`: A bug fix.
- `docs`: Documentation changes only.
- `style`: Changes that do not affect code meaning (formatting, whitespace).
- `refactor`: Code change that neither fixes a bug nor adds a feature.
- `test`: Adding missing tests or correcting existing tests.
- `chore`: Maintenance tasks, dependency updates, build script changes.
