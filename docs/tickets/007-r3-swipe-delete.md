# Ticket 007 — R3 Swipe delete

## Goal

Swipe-to-delete on Home with confirm dialog; DELETE `/tasks/{id}` when API connected.

## Scope

- FR-042
- Swipe gesture on task row
- Confirm dialog before delete (OQ-4)
- DELETE API call + optimistic remove + revert on fail
- DEF-03

## Files

- `src/components/home/TaskRow.tsx`
- `src/repositories/ApiTaskRepository.ts`

## Acceptance Criteria

- FR-042
- DEF-03
- Deleted task: detail 404 handled (AC-006)

## Test Plan

- Manual swipe → confirm → task removed
- API DELETE verified on staging

## Out of Scope

- Due dates (ticket 008)
- Checked list styling (ticket 009)
