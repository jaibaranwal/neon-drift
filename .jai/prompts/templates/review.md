---
id: template-review-v1
name: Pre-Commit Code Review Template
version: 1.0.0
type: template
description: Parameterized prompt template for code review checklist execution
variables:
  author_role: { type: string, required: true, description: "Role authoring code changes" }
  modified_files: { type: string, required: true, description: "List of modified files" }
  test_evidence: { type: string, required: true, description: "Terminal test execution output" }
---

# Code Review Audit Template

## Review Scope

- **Author Role**: `{{author_role}}`
- **Modified Files**:
{{modified_files}}

## Test Execution Evidence

```text
{{test_evidence}}
```

## Checklist Audit

- [ ] Correctness & contract integrity verified.
- [ ] Zero lint/compiler errors or swallowed exceptions.
- [ ] No hardcoded secrets or credentials.
- [ ] Review comments categorized as Blocking or Non-blocking.
