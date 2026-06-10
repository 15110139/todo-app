# Ticket 009 — R3 Checked list

## Goal

Completed task visual treatment per Checked list Figma frame (212:367).

## Scope

- FR-041
- Strikethrough / completed filter per design
- OQ-6: until this ships, completed tasks stay visible with checkbox only

## Files

- `src/components/home/TaskRow.tsx`
- `src/components/home/CompletedFilter.tsx` (if design requires)

## Acceptance Criteria

- DEF-02
- FR-041

## Test Plan

- Manual: complete task → strikethrough or filter per Figma
- VIS regression if baseline updated

## Out of Scope

- Hide completed by default without design sign-off
