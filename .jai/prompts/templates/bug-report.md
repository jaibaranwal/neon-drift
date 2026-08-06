---
id: template-bug-report-v1
name: Bug Report & Reproduction Template
version: 1.0.0
type: template
description: Parameterized prompt template for defect analysis and reproduction test creation
variables:
  bug_id: { type: string, required: true, description: "Bug identifier" }
  error_trace: { type: string, required: true, description: "Un-truncated stack trace or error log" }
  reproduction_steps: { type: string, required: true, description: "Steps to reproduce failure" }
---

# Defect Reproduction Template — {{bug_id}}

## Defect Summary

- **Bug ID**: `{{bug_id}}`

## Error Log Trace

```text
{{error_trace}}
```

## Reproduction Steps

{{reproduction_steps}}

## Resolution Steps

1. Write failing regression test capturing error condition.
2. Fix root cause in source code.
3. Verify test suite passes 100% green and log update in `.jai/bugs.md`.
