# Ticket 001 — R0 Expo scaffold

## Goal

Bootstrap React Native + Expo app with tab navigation (Home ↔ Calendar) and project layout per ADR 0003/0004.

## Scope

- Expo init (TypeScript, Expo Router)
- Tab navigator: Home, Calendar
- Folder layout: `app/`, `src/repositories/`, `src/stores/`, `src/types/`
- `TaskRepository` interface + stub `InMemoryTaskRepository`
- Seed data hook (device local date; 26 Dec demo tasks for calendar QA per OQ-2)
- Dev tooling: lint, typecheck scripts

## Files

- `app/(tabs)/_layout.tsx`, `app/(tabs)/index.tsx`, `app/(tabs)/calendar.tsx`
- `src/repositories/TaskRepository.ts`, `src/repositories/InMemoryTaskRepository.ts`
- `src/types/task.ts`
- `package.json`, `app.json`, `tsconfig.json`

## Acceptance Criteria

- App launches on iOS simulator with Home and Calendar tabs
- Tab switch preserves in-memory state (HP-06 partial)
- `TaskRepository` interface exists; in-memory impl returns seed tasks

## Test Plan

- Manual: launch app, switch tabs
- `npm run typecheck` passes

## Out of Scope

- Full Home/Calendar UI (tickets 002–004)
- API integration (ticket 005)
- Maestro / VIS tests (ticket 004+)
