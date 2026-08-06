# API Design Standards

> **API design conventions, RESTful resource modeling, HTTP status codes, schema validation, pagination, and authentication standards for JAI AI Development OS.**
> Operates in accordance with the [Standards Engine Architecture](../docs/architecture/standards-engine.md).

---

## 1. RESTful Resource Conventions

APIs designed within JAI AI Development OS must adhere to clean, predictable RESTful conventions:

- **Noun-Based Resources**: Use plural nouns for URI endpoints (e.g., `/api/v1/projects`, `/api/v1/tasks`). Verbs are strictly forbidden in REST URIs.
- **HTTP Method Semantics**:
  - `GET`: Retrieve resource or collection representation (idempotent, safe).
  - `POST`: Create a new resource under target collection.
  - `PUT`: Replace or update an entire existing resource representation.
  - `PATCH`: Apply partial modifications to a resource.
  - `DELETE`: Remove a resource (idempotent).
- **Sub-Resource Nesting**: Nest sub-resources to express ownership up to 2 levels deep (e.g., `/api/v1/projects/{projectId}/tasks`). Beyond 2 levels, flatten the resource URI.

---

## 2. API Versioning Strategy

- **URI Path Versioning**: All public APIs must include major versioning in the URL path (e.g., `/api/v1/`, `/api/v2/`).
- **Backward Compatibility**: Non-breaking changes (adding optional fields) do not require a major version bump. Breaking changes (removing fields, renaming endpoints) require incrementing the major path version and deprecating the old path via `Sunset` header.

---

## 3. URI & Payload Naming Standards

- **URI Paths**: Lowercase kebab-case (e.g., `/api/v1/project-templates`).
- **JSON Request & Response Payloads**: Lowercase camelCase (e.g., `taskId`, `createdAt`, `completionCriteria`).
- **Query Parameters**: Lowercase camelCase (e.g., `pageIndex`, `pageSize`, `sortBy`).

---

## 4. HTTP Status Code Standards

Endpoints must return explicit, semantic HTTP status codes matching outcome semantics:

| HTTP Status Code | Meaning | Standard Application |
| :--- | :--- | :--- |
| `200 OK` | Successful request | Returning data for `GET`, `PUT`, `PATCH` |
| `201 Created` | Resource created | Successful `POST` creating a resource |
| `204 No Content` | Success with empty body | Successful `DELETE` operation |
| `400 Bad Request` | Client validation failure | Malformed JSON or invalid schema |
| `401 Unauthorized` | Missing authentication | Unauthenticated caller |
| `403 Forbidden` | Insufficient permissions | Authorized caller lacking role access |
| `404 Not Found` | Resource does not exist | Target resource ID missing |
| `409 Conflict` | Resource state conflict | Duplicate unique key or concurrent update |
| `422 Unprocessable` | Domain rule violation | Syntax valid, but business rule fails |
| `500 Internal Error` | Server defect | Unexpected unhandled server exception |

---

## 5. Schema Validation & Error Payloads

All incoming payloads must be strictly validated against JSON Schemas or OpenAPI contracts before processing:

### Standard RFC 7807 Error Response Format

```json
{
  "type": "https://jai.ai/errors/validation-error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "Field 'taskTitle' is required and must not be empty.",
  "instance": "/api/v1/tasks",
  "invalidParams": [
    { "name": "taskTitle", "reason": "Must not be empty string" }
  ]
}
```

---

## 6. Pagination Standards

Collections returning $>50$ items must enforce cursor-based or limit-offset pagination:

- **Query Parameters**: `limit` (max 100, default 20) and `cursor` (opaque base64 string).
- **Pagination Response Schema**:

  ```json
  {
    "data": [],
    "pagination": {
      "limit": 20,
      "nextCursor": "eyJpZCI6IDEwMH0=",
      "hasMore": true
    }
  }
  ```

---

## 7. Authentication & Authorization Standards

- **Bearer Token Authentication**: Transmit credentials via the standard `Authorization: Bearer <token>` HTTP header.
- **Role-Based Access Control (RBAC)**: Enforce explicit permission checks on every protected endpoint matching the AI Role permission tiers defined in [`docs/architecture/mcp-framework.md`](../docs/architecture/mcp-framework.md).
