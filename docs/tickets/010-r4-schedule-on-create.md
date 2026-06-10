# Ticket 010 — R4 Schedule on create

## Goal

Add schedule fields to create flow so new tasks can appear on Calendar immediately.

## Scope

- FR-043
- `scheduledStart` / `scheduledEnd` on create form
- Validation: end after start (business rule 5)
- Calendar updates after save without separate edit

## Files

- `src/components/create/*`
- `src/repositories/*`

## Acceptance Criteria

- New scheduled task appears on Calendar for correct day after create
- Invalid schedule blocked (400 when API live)

## Test Plan

- Manual: create with schedule → switch to Calendar → block visible
- VAL: end ≤ start rejected

## Out of Scope

- Offline / 409 conflict handling (R4 optional per PRD)
- Recurring schedules
