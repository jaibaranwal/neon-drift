---
id: template-task-v1
name: Atomic Task Execution Template
version: 1.0.0
type: template
description: Parameterized prompt template for executing single atomic task units
variables:
  task_id: { type: string, required: true, description: "Task identifier" }
  task_title: { type: string, required: true, description: "Summary of task" }
  assigned_role: { type: string, required: true, description: "Assigned AI role" }
  bound_skill: { type: string, required: false, default: "None", description: "Bound skill package" }
  completion_criteria: { type: string, required: true, description: "Done-when criteria checklist" }
---

# Task Execution Template — {{task_id}}

## Task Overview

- **ID**: `{{task_id}}`
- **Title**: {{task_title}}
- **Assigned Role**: `{{assigned_role}}`
- **Bound Skill**: `{{bound_skill}}`

## Instructions

1. Inspect target files and relevant memory context before writing modifications.
2. Execute small atomic edits ($<100$ LOC changes).
3. Run verification test suite.

## Completion Criteria

{{completion_criteria}}
