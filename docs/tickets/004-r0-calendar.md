# Ticket 004 — R0 Calendar

## Goal

Calendar tab: date strip, 6:00–18:00 timeline, scheduled blocks, tap block → detail.

## Scope

- FR-030–FR-034
- 7-day date strip centered on selection
- Timeline 6:00–18:00; blocks positioned by `scheduledStart`/`scheduledEnd`
- Color blocks by category; unscheduled tasks hidden (FR-033)
- Calendar day = local date of `scheduledStart` (OQ-3)
- Empty state: `Nothing scheduled` per [empty-states.md](../specs/empty-states.md)
- HP-05, HP-06, EDGE-04
- VIS-01, VIS-02 setup (Maestro config if applicable)

## Files

- `app/(tabs)/calendar.tsx`
- `src/components/calendar/*`
- `src/utils/scheduleLayout.ts`

## Acceptance Criteria

- AC-003 Calendar block
- HP-05, HP-06, EDGE-04
- R0 exit: AC-001–003, HP-01–06

## Test Plan

- Manual HP-05, HP-06, EDGE-04
- VIS-01, VIS-02 when Maestro enabled (`VISUAL_DEMO_DATE` for CI per PRD)

## Out of Scope

- API `?scheduledOn=` query (ticket 005)
- Schedule on create (ticket 010)
