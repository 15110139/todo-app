# Ticket 003 — R0 Create & detail

## Goal

Create-task modal and task detail screen with validation and local persistence.

## Scope

- FR-010–FR-015 (create)
- FR-020–FR-024 (detail)
- Create: FAB, title required, optional category pills, subtasks after title
- Detail: edit title/subtasks; category read-only (FR-022)
- Close without save discards edits (OQ-5)
- Business rules 1–4, 8 (trim title, drop empty subtasks)
- Navigate Home ↔ detail ↔ create modal

## Files

- `app/task/[id].tsx`
- `src/components/create/*`, `src/components/detail/*`
- `src/repositories/InMemoryTaskRepository.ts`

## Acceptance Criteria

- AC-001 Create task
- AC-005 Validation
- AC-006 Detail 404 (local: missing id → safe back)
- HP-01, HP-04, VAL-01, VAL-02

## Test Plan

- Manual HP-01, HP-04, VAL-01, VAL-02
- Open deleted/missing task id → navigate back without crash

## Out of Scope

- API errors (ticket 005)
- Category edit on detail (deferred)
- Schedule on create (FR-043, ticket 010)
