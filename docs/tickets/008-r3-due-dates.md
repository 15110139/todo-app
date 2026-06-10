# Ticket 008 — R3 Due dates

## Goal

Show due date on Home list row when `dueDate` set (deferred Figma frame 212:408).

## Scope

- FR-040
- Row UI for `dueDate` field
- API field already on task resource

## Files

- `src/components/home/TaskRow.tsx`
- `src/types/task.ts`

## Acceptance Criteria

- DEF-01
- Due date visible only when set

## Test Plan

- Manual: task with dueDate shows formatted date on row

## Out of Scope

- Schedule on create (ticket 010)
- Recurring due dates
