# Doc ownership across mobile and backend repos

**This repository (`todo-app`) is the mobile repo.** A separate backend repository owns the task API.

| Document | Owner | Consumer |
|----------|-------|----------|
| PRD, QA test cases, UX/Figma refs | **Mobile** (this repo) | Both teams |
| `CONTEXT.md`, mobile tickets | **Mobile** | Mobile agents |
| `openapi.yaml` (source of truth) | **Backend** | Mobile integrates against tagged releases |
| `docs/specs/api-contract.md` | **Mobile** (pointer only) | Links to backend OpenAPI tag — not a duplicate spec |

**Why:** Product intent and client test cases stay with the app; the running API defines the contract. Mobile references `openapi.yaml` at a pinned tag (e.g. `v1.0.0`) to avoid drift.

**Backend repo (planned):** `todo-app-api` — path TBD when created.
