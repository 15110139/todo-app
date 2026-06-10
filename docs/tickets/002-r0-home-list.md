# Ticket 002 — R0 Home list

## Goal

Home screen: task list, category filters, completion toggles, inline subtask expand, empty states.

## Scope

- FR-001–FR-008
- Category filter grid (Health, Work, Mental Health, Others) with counts (FR-004)
- Filter toggle / clear (FR-002, FR-003)
- Task + subtask checkbox toggles (FR-005, FR-007)
- Row tap → detail navigation; chevron → expand (see [home-interactions.md](../specs/home-interactions.md))
- Empty states per [empty-states.md](../specs/empty-states.md)
- Zustand store fed by `InMemoryTaskRepository`
- Device local date on “Today” label (OQ-2)

## Files

- `app/(tabs)/index.tsx`
- `src/components/home/*`
- `src/stores/taskStore.ts`
- `src/repositories/InMemoryTaskRepository.ts` (seed + CRUD)

## Acceptance Criteria

- AC-002 Filter
- HP-02, HP-03, EDGE-01, EDGE-02, EDGE-03
- FR-006/FR-008 interaction split verified

## Test Plan

- Manual HP-02, HP-03, EDGE-01, EDGE-02
- Component tests for filter logic (optional)

## Out of Scope

- Create modal (ticket 003)
- Calendar (ticket 004)
- API persistence
