# Architecture — Logical View

> Extracted from [PRD](../prd/PRD.md) Appendix.

```mermaid
flowchart TB
  UI[Mobile UI]
  Logic[Task logic]
  Local[Device store v1]
  API[Task service]
  DB[(Database)]
  UI --> Logic
  Logic --> Local
  Logic -.-> API
  API --> DB
```

## Layers

| Layer | Responsibility |
|-------|----------------|
| Mobile UI | Home, Calendar, Create, Detail screens per Figma |
| Task logic | Validation, filter, schedule layout, optimistic UI |
| TaskRepository | `InMemoryTaskRepository` (v1) → `ApiTaskRepository` (R1) |
| Zustand store | UI state; selectors only; fed by repository |
| Task service (target) | REST `/v1` CRUD, auth (P2), persistence |
| Database | Task + subtask records per user |

## Repository boundaries

| Repository | Repo | Owns |
|------------|------|------|
| **Mobile** | `todo-app` (this repo) | React Native + Expo, PRD, QA cases, device store (v1), UI tests (HP/VIS) |
| **Backend** | `todo-app-api` (planned) | Task service (`/v1`), `openapi.yaml`, database, auth (R2), contract tests |

See [ADR 0001](../adr/0001-two-repositories.md), [ADR 0002](../adr/0002-doc-ownership.md), [ADR 0003](../adr/0003-react-native-expo.md), [ADR 0004](../adr/0004-zustand-repository-pattern.md).

## Milestone alignment

| Phase | Data authority |
|-------|----------------|
| R0 / v1 | Device-local only |
| R1 | API is system of record; app integrates |
| R2 | Per-user isolation via Bearer auth |
