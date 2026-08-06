---
name: skill-template-name
version: 1.0.0
description: A clear, single-sentence summary of what this skill enables an AI agent to accomplish.
roles:
  - RoleName
triggers:
  - "trigger-phrase-1"
  - "trigger-phrase-2"
inputs:
  - name: input_parameter
    type: string
    required: true
    description: Explanation of the input parameter expected by this skill.
outputs:
  - name: output_artifact
    type: markdown
    description: Explanation of the output artifact produced by this skill.
tags:
  - category-tag
---

# [Skill Title]

> **Brief summary of the skill's purpose and scope within JAI AI Development OS.**

---

## 1. Purpose

Explain the primary purpose of this skill, the problem it solves, and how it enables AI agents to execute engineering tasks consistently.

---

## 2. When to Use

Specify activation triggers, workflow phases, and context conditions where this skill should be loaded by the Orchestration Router.

---

## 3. Inputs

Document all expected parameters, configuration settings, or initial parameters passed to this skill:

- `param_1`: Description of parameter 1.
- `param_2`: Description of parameter 2.

---

## 4. Outputs

Detail the produced artifacts, state changes, or return values:

- `artifact_1`: Description of output 1.
- `artifact_2`: Description of output 2.

---

## 5. Required Context

List files, schemas, rules, or environment state that must be read or available prior to execution:

- Target files, subsystem READMEs, or rules in [`rules/engineering.md`](../../rules/engineering.md).
- Subsystem specifications or API schemas.

---

## 6. Execution Process

Step-by-step procedural playbook detailing exactly how an agent executes this skill:

### Step 1: Inspection & Context Gathering

- Detail specific files, logs, or schemas to read first.
- Specify non-destructive context inspection commands.

### Step 2: Execution & Modification

- Provide clear, procedural instructions for carrying out the core execution logic.
- Reference coding standards from [`rules/engineering.md`](../../rules/engineering.md).

### Step 3: Verification & Output Generation

- Detail exact commands or verification checks required to prove correctness.
- Define expected output format and state persistence.

---

## 7. Quality Checklist

List mandatory quality checks the output must satisfy before completion:

- [ ] Item 1: Verification against engineering rules.
- [ ] Item 2: Formatting and link integrity check.
- [ ] Item 3: Zero side effects on unrelated components.

---

## 8. Common Failure Cases & Error Recovery

Document known edge cases, common failure modes, and recovery procedures:

- **Failure Case 1**: Description and recovery procedure.
- **Failure Case 2**: Description and recovery procedure.

---

## 9. Success Criteria

Define explicit, verifiable conditions that signal clean completion of this skill:

- Criterion 1: Concrete empirical verification achieved.
- Criterion 2: Quality checklist 100% satisfied.

---

## 10. References

Link to authoritative repository rules, architecture specifications, and standards (do not duplicate content):

- [`AGENTS.md`](../../AGENTS.md) — Operating manual & roles
- [`rules/engineering.md`](../../rules/engineering.md) — Engineering standards & review checklist
- [`JAI.md`](../../JAI.md) — System philosophy
