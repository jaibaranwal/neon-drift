---
name: git-operations
version: 1.0.0
description: Execute atomic git commits, enforce Conventional Commits standards, manage feature branches, and preserve safety guardrails.
roles:
  - Developer (All Roles)
triggers:
  - "commit changes"
  - "git operations"
  - "conventional commits"
  - "create branch"
inputs:
  - name: commit_type
    type: string
    required: true
    description: "Conventional commit type (feat, fix, docs, refactor, test, chore)."
  - name: commit_scope
    type: string
    required: false
    description: Subsystem or component scope identifier (e.g., mcp, skills, docs).
  - name: commit_summary
    type: string
    required: true
    description: Concise imperative summary of the change.
outputs:
  - name: git_commit
    type: string
    description: Atomic git commit created adhering to Conventional Commits.
tags:
  - git
  - commits
  - branching
  - safety
---

# Universal Skill: Git Operations & Atomic Commits

> **Standard capability package for version control conventions, Conventional Commits formatting, feature branching, and safety guardrails.**

---

## 1. Purpose

The `git-operations` skill guides AI agents in executing clean, atomic version control actions adhering strictly to [`rules/engineering.md`](../../rules/engineering.md) §5. It governs Conventional Commits formatting, feature branch creation, pre-commit staging validation, and safety guardrails (preventing secret commits or force-pushes).

---

## 2. When to Use

Activate this skill when:

- Creating atomic git commits for completed features, bug fixes, or docs.
- Initializing feature, bugfix, or chore branches (`feature/*`, `bugfix/*`).
- Pre-commit checking for staged secrets, API keys, or unintended temporary files.

---

## 3. Inputs

- `commit_type`: `feat` | `fix` | `docs` | `refactor` | `test` | `chore`.
- `commit_scope`: Target subsystem (`skills`, `workflows`, `rules`, etc.).
- `commit_summary`: Imperative present-tense summary ($<50$ characters).

---

## 4. Outputs

- `git_commit`: Verified atomic git commit on the active branch.

---

## 5. Required Context

- Version control standards: [`rules/engineering.md`](../../rules/engineering.md) §5 (Git Conventions).
- Operating manual: [`AGENTS.md`](../../AGENTS.md) §7 (Git Workflow) & §14 (Safety & Escalation).

---

## 6. Execution Process

### Step 1: Pre-Commit Security & Staging Audit

- Run `git status` and `git diff --staged` to inspect candidate files.
- **Security Check**: Confirm ZERO secrets, private tokens, credentials, or `.env` files are staged.
- **Hygiene Check**: Confirm zero temporary test files or un-indexed scratch scripts are staged.

### Step 2: Branch & Commit Message Formatting

- Verify active branch name follows standard pattern: `feature/<desc>`, `bugfix/<desc>`, `docs/<desc>`, `chore/<desc>`.
- Format commit message per Conventional Commits specification:

  ```text
  <type>(<scope>): <short imperative summary>
  ```

- **Example**: `feat(skills): add core universal skills library`

### Step 3: Atomic Execution & Verification

- Execute commit (`git commit -m "..."`).
- **Rule**: Keep commits atomic — one logical, testable unit of work per commit.
- **Hard Guardrail**: NEVER force-push (`git push --force`) to `main` under any circumstances (`AGENTS.md` §14).

---

## 7. Quality Checklist

- [ ] Zero secrets, tokens, or credentials staged in commit.
- [ ] Commit message strictly follows Conventional Commits format (`type(scope): summary`).
- [ ] Commit summary uses imperative, present-tense phrasing ("add", not "added").
- [ ] Commit is atomic and logically isolated.

---

## 8. Common Failure Cases & Error Recovery

- **Batched Unrelated Changes**: Combining a bug fix and doc refactor into one commit. *Recovery*: Unstage files (`git reset HEAD~1`), split into two separate atomic commits.
- **Non-Standard Commit Message**: Message lacks type prefix (e.g., `updated files`). *Recovery*: Amend commit message (`git commit --amend -m "docs(skills): update file references"`).

---

## 9. Success Criteria

- Clean, atomic commit created on active feature branch.
- Conventional Commits message format verified.
- Zero safety violations or secret exposures.

---

## 10. References

- [`rules/engineering.md`](../../rules/engineering.md) §5 — Git & Version Control Conventions
- [`AGENTS.md`](../../AGENTS.md) §7 — Git Workflow & Safety
- [`AGENTS.md`](../../AGENTS.md) §14 — Safety & Escalation Rules
