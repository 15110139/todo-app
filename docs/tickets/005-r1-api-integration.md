# Ticket 005 — R1 API integration

## Goal

Swap `InMemoryTaskRepository` for `ApiTaskRepository`; app uses backend as system of record.

## Scope

- `ApiTaskRepository` implementing `TaskRepository`
- GET `/tasks` on launch; POST/PATCH flows per [api-contract.md](../specs/api-contract.md)
- Subtask PATCH on Home toggles; full `subtasks[]` on detail PATCH (OQ-1)
- Optimistic UI + revert on failure (OQ-8 last-write-wins)
- Error handling: ERR-01–03, banner + retry
- Dev flag to fall back to in-memory (PRD Week 3)
- Pin OpenAPI version from `todo-app-api` repo

## Files

- `src/repositories/ApiTaskRepository.ts`
- `src/api/client.ts`, `src/api/generated/*` (if OpenAPI codegen)
- `app/_layout.tsx` (repository provider / init)
- `.env.example` (`API_BASE_URL`)

## Acceptance Criteria

- AC-004 API persistence
- ERR-01, ERR-02, ERR-03
- HP-01–06 on staging API

## Test Plan

- Integration tests against staging API
- Manual: create → kill app → reopen → task persists
- VAL-03 when API live

## Out of Scope

- Bearer auth (ticket 006)
- Backend service implementation (`todo-app-api` repo)
