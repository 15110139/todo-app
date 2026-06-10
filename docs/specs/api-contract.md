# API Contract — Task Service

> **Source of truth:** Backend repo `openapi.yaml` (not maintained here).
>
> Requirements summary lives in [PRD §API Requirements](../prd/PRD.md). Pin mobile builds to a tagged OpenAPI release from the backend repo.

## Backend contract (authoritative)

| Item | Location |
|------|----------|
| OpenAPI spec | `todo-app-api/openapi.yaml` _(backend repo — create at R1)_ |
| Pinned version | Record in mobile env / config when R1 integration starts |
| Contract tests | Backend repo CI |

## Pre-R1 summary (from PRD)

Until `openapi.yaml` exists, implement against [PRD](../prd/PRD.md) §API Requirements:

- Base: `{host}/v1` · JSON
- Auth P1: optional dev API key · P2: `Bearer <token>`
- Endpoints: `GET/POST/PATCH/DELETE /tasks`, `GET /tasks?scheduledOn=`, `PATCH /tasks/{id}/subtasks/{subtaskId}`
- Subtask updates (OQ-1): per-subtask PATCH on Home; full `subtasks[]` on detail PATCH

Do not extend this file with endpoint details once OpenAPI is published — update the backend spec instead.
