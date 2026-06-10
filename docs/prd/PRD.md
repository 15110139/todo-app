# Todo App PRD

> **Source:** [Todo-App-PRD-source.pdf](./Todo-App-PRD-source.pdf) · Version 2.0 (implementation-ready)

## Feature Name

Todo App — mobile task list, categories, subtasks, and day calendar (Figma Designs alignment)

## Document control

| Field | Value |
|-------|-------|
| Version | 2.0 (implementation-ready) |
| Status | v1 shipped (device-local); backend planned |
| Design source | Figma — Designs section |
| Assumptions | Listed in §Open Questions; inferred defaults marked (Assumption) |

## Background

The product is a personal todo application for iOS-style mobile (design frame 430×932). v1 delivers the Main screens journey: Home list with life-area filters, create task, task detail, and Calendar with timed blocks. Design fidelity is governed by committed Figma frames, not live Figma during build.

## Problem Statement

Users need to capture, organize, and complete daily tasks—and see scheduled work on a timeline—without losing data or clarity. v1 proves the experience on-device but does not persist tasks after the app closes. The target state adds a task service so data survives restarts and can be scoped per user.

## Goals

| Goal | Measure of success |
|------|-------------------|
| Match Main screens Figma flows | Home, Calendar, Create, Detail usable per linked frames |
| Support task + subtask + category model | CRUD and completion on device (v1) and server (target) |
| Enable calendar scheduling | Blocks shown when start+end exist on selected day |
| Prepare for persistence | API contract and business rules defined before backend build |

## Non-Goals

- User accounts in v1 (planned phase 2 with API)
- Push notifications, recurring tasks, attachments, collaboration
- Web client, Figma Bonus section
- Decorative Figma status-bar components as product UI
- Analytics platform in v1 (Assumption: none until stated otherwise)

## Target Users

| Persona | Needs |
|---------|-------|
| Daily planner | Quick add, complete, filter by Health / Work / Mental Health |
| Schedule-oriented user | See tasks on a day timeline and open details from a block |
| Subtask user | Break work into steps; check off on Home or in detail |

## User Stories

### v1 (shipped intent)

1. Filter and browse today's task list by category.
2. Complete tasks and subtasks from Home.
3. Create tasks with optional category and subtasks.
4. Edit task title and subtasks in detail.
5. View calendar by day with time blocks.
6. Switch Home ↔ Calendar via tabs.

### Deferred (design frames exist)

1. Due dates on list rows — With dates frame.
2. Completed visual treatment / filter — Checked list frame.
3. Swipe to delete — Swipe to delete frame.
4. Schedule on create so new tasks appear on Calendar immediately.

### With task service

1. Tasks persist after app close.
2. Saves confirmed; validation errors shown clearly.
3. Tasks private per signed-in user.

## Scope

### In scope (v1)

- Screens: Home `212:519`, Calendar `212:739`, New task `212:244` / `212:293`, View task `212:631`
- Category tags and 2×2 filter grid; Others = uncategorized
- Subtasks: expand on Home; full edit in detail
- Calendar: date strip ±3 days; timeline 6:00–18:00 (Assumption: fixed window per design)
- Device-local task store for session

### In scope (backend — planned)

- REST `/v1` task API per [API contract](../specs/api-contract.md)
- Phase 1: persistence without end-user auth (Assumption: single-tenant or dev API key)
- Phase 2: Bearer auth, per-user data isolation

### Out of scope

See Non-Goals. v1 explicitly excludes server, sign-in, sync, and deferred Figma list variants until prioritized.

## User Flows

### Flow A — Home → Create → Home

| Step | User action | System behavior | UI state | API (target) | Errors | Result |
|------|-------------|-----------------|----------|--------------|--------|--------|
| A1 | Opens app | Loads task list | Home, "Today" + date label | GET `/tasks` | Network/auth failure → error banner + retry | List visible |
| A2 | Taps Add (FAB) | Opens create modal | New task empty `212:244` | — | — | Form ready |
| A3 | Enters title | Enables subtask section after non-empty title | Active layout `212:293` (Assumption) | — | — | Can add subtasks |
| A4 | Optional: category, subtasks | Local state only | Pills + subtask fields | — | — | — |
| A5 | Taps Save | Validates title; creates task; closes modal | Home list updated | POST `/tasks` | 400 → inline message; 5xx → retry | Task on Home |
| A6 | Taps Close | Discards draft | Home | — | — | No new task |

### Flow B — Home → Detail → Home

| Step | User action | System behavior | UI state | API (target) | Errors | Result |
|------|-------------|-----------------|----------|--------------|--------|--------|
| B1 | Taps task row | Opens detail | View task `212:631` | GET `/tasks/{id}` optional if list stale | 404 → navigate back | Detail shown |
| B2 | Edits title/subtasks | Local form state | Editable fields; category read-only v1 | — | — | — |
| B3 | Save | Persists; returns previous screen | — | PATCH `/tasks/{id}` | 400/404/5xx handled | Updated list |
| B4 | Close without save | (Assumption: loses unsaved edits) | Previous screen | — | — | No server write |

### Flow C — Home filter & complete

| Step | User action | System behavior | UI state | API (target) | Errors | Result |
|------|-------------|-----------------|----------|--------------|--------|--------|
| C1 | Taps category chip | Filters list; updates count | One chip selected | Client filter on cached list | — | Subset shown |
| C2 | Taps same chip again | Clears filter | All tasks | — | — | Full list |
| C3 | Taps task checkbox | Toggles completed | Checkbox filled | PATCH completed | Fail → revert checkbox (Assumption) | State saved |
| C4 | Expands subtasks | Shows nested rows | Chevron expanded | — | — | — |
| C5 | Toggles subtask | Toggles completed | Subtask checked | PATCH subtask or task | Fail → revert (Assumption) | State saved |

### Flow D — Calendar → Detail

| Step | User action | System behavior | UI state | API (target) | Errors | Result |
|------|-------------|-----------------|----------|--------------|--------|--------|
| D1 | Opens Calendar tab | Default selected day (Assumption: demo 26 Dec 2024 for design parity) | Calendar `212:739` | GET `/tasks` or `?scheduledOn=` | — | Strip + timeline |
| D2 | Selects another day | Reloads blocks for day | New selection highlighted | Filter client or query param | — | Blocks update |
| D3 | Taps block | Opens detail for task | View task | GET `/tasks/{id}` | 404 → back | Same as Flow B |

## Functional Requirements

### Home & list

| ID | Description | Trigger | Expected behavior | Acceptance criteria |
|----|-------------|---------|-------------------|---------------------|
| FR-001 | Show task list | App opens | Render all tasks unless filter active | Given tasks exist, When user opens Home, Then ≥1 row OR empty state (Assumption: empty state copy TBD) |
| FR-002 | Category filter | Tap filter chip | Filter tasks by category; Others = no category | Given 3 health tasks, When Health selected, Then only health tasks shown |
| FR-003 | Clear filter | Tap active chip again | Show all tasks | Given filter on, When same chip tapped, Then all tasks shown |
| FR-004 | Filter counts | Home rendered | Each chip shows count for its bucket | Given 2 untagged tasks, When Home loads, Then Others count = 2 |
| FR-005 | Toggle task complete | Tap checkbox | Flip completed | Given open task, When checkbox tapped, Then completed = true |
| FR-006 | Expand subtasks | Tap expand OR row (Assumption: row opens detail; expand control toggles) | Show subtask rows | Given task with subtasks, When expand tapped, Then subtasks visible |
| FR-007 | Toggle subtask | Tap subtask checkbox | Flip subtask completed | Given expanded subtask, When toggled, Then subtask completed changes |
| FR-008 | Open detail | Tap task row (title area) | Navigate to detail | Given valid task, When row tapped, Then detail opens |

### Create task

| ID | Description | Trigger | Expected behavior | Acceptance criteria |
|----|-------------|---------|-------------------|---------------------|
| FR-010 | Open create | Tap FAB | Present modal | When FAB tapped, Then create modal visible |
| FR-011 | Require title | Tap Save | Reject if empty after trim | Given empty title, When Save tapped, Then task not created |
| FR-012 | Optional category | Tap category pill | Toggle selection; allow none | Given pill tapped twice, Then category cleared |
| FR-013 | Subtasks after title | Title non-empty | Show add subtask | Given title entered, When user looks at form, Then can add subtasks |
| FR-014 | Save create | Save + valid title | Create task; return Home | Given valid form, When Save, Then task appears on Home |
| FR-015 | Cancel create | Close | Discard draft | When Close, Then no new task |

### Task detail

| ID | Description | Trigger | Expected behavior | Acceptance criteria |
|----|-------------|---------|-------------------|---------------------|
| FR-020 | Show detail | Navigate with id | Load task | Given existing id, When opened, Then title shown |
| FR-021 | Edit title/subtasks | User types | Local edit | User can change title |
| FR-022 | Category read-only v1 | Detail open | Display tag only | Category not editable v1 |
| FR-023 | Save detail | Save | Persist; trim empty subtasks; navigate back | Given valid title, When Save, Then changes on Home |
| FR-024 | Missing task | Open deleted id | Safe exit | Given unknown id, When opened, Then user returned back |

### Calendar

| ID | Description | Trigger | Expected behavior | Acceptance criteria |
|----|-------------|---------|-------------------|---------------------|
| FR-030 | Date strip | Calendar tab | Show 7 days centered on selection | User can select different day |
| FR-031 | Timeline window | Day selected | Show hours 6:00–18:00 | Timeline visible |
| FR-032 | Scheduled blocks | Day selected | Position blocks by time; color by category | Given scheduled task on day, When day selected, Then block appears |
| FR-033 | Unscheduled hidden | Day selected | Tasks without schedule not on timeline | Given no schedule, When Calendar open, Then task not on timeline |
| FR-034 | Open from block | Tap block | Open detail | When block tapped, Then detail opens |

### Deferred

| ID | Description |
|----|-------------|
| FR-040 | Show due date on row when dueDate set |
| FR-041 | Strikethrough / completed filter per Checked list frame |
| FR-042 | Swipe delete with confirm dialog (OQ-4) |
| FR-043 | Schedule fields on create |

## Business Rules

1. **Title:** Required to save; trim whitespace; minimum 1 character after trim.
2. **Category:** Optional; values `health`, `work`, `mentalHealth`; filter **Others** = tasks with no category.
3. **Filter toggle:** Second tap on active category clears filter.
4. **Subtasks:** Empty titles dropped on save; default not completed.
5. **Schedule:** Calendar block only if both `scheduledStart` and `scheduledEnd` set; end after start; day match uses start date in device local timezone (Assumption).
6. **Timeline:** Only 6:00–18:00 visible; blocks clamped to window (Assumption from v1 behavior).
7. **v1 create:** No schedule on create → task not on Calendar until schedule added (future).
8. **Detail v1:** Category not editable on detail screen.
9. **Server:** Same validation as rules 1–5 when API is authoritative.

## UI/UX Requirements

| ID | Requirement |
|----|-------------|
| UX-001 | Visual source of truth: Figma frames in §Figma Reference; baseline PNGs for regression |
| UX-002 | Home primary frame: `212:519` |
| UX-003 | Components: Tag `216:688`, Header `212:661`, Filter chip `212:569`, FAB `214:267`, Close `214:251`, Date cell `212:769` |
| UX-004 | Mobile frame 430×932; use device safe areas, not Figma status-bar artwork |
| UX-005 | Save button disabled or ineffective until title valid (create) |
| UX-006 | Accessibility (Assumption): checkboxes have screen-reader labels; touch targets ≥44pt where feasible |

### Figma Reference (screens)

| Screen | Node | Status |
|--------|------|--------|
| Home | `212:519` | v1 |
| Calendar | `212:739` | v1 |
| New task empty | `212:244` | v1 |
| New task active | `212:293` | v1 |
| View task | `212:631` | v1 |
| With dates | `212:408` | Deferred |
| Checked list | `212:367` | Deferred |
| Swipe delete | `214:398` | Deferred |

## Data Requirements

- **v1:** In-memory collection only; seed data for demo includes 26 Dec 2024 scheduled examples (Assumption for design QA).
- **Validation:** Per Business Rules; max field lengths (Assumption: title ≤ 500 chars until product says otherwise).
- **Audit/logging (target):** Request id, user id, task id on mutations; no PII in logs beyond user id (Assumption).

| Entity | Retention | Notes |
|--------|-----------|-------|
| Task | Persistent (target) | UUID server-generated |
| Subtask | Owned by task | Cascade delete with task |
| User | Phase 2 | Owns tasks |

## Error Handling

| Scenario | v1 (local) | Target (API) |
|----------|------------|--------------|
| Empty title on save | Block save | 400 VALIDATION_ERROR |
| Task not found | Navigate back | 404 |
| Network offline | N/A | Banner + cached read (Assumption phase 3) |
| Server 5xx | N/A | Retry + non-destructive revert of optimistic UI (Assumption) |
| Concurrent edit | Last write wins locally | P1: last-write-wins (OQ-8); 409 deferred to R4 |

User-visible: short message; no silent failure on save (Assumption).

## Edge Cases

| Case | Expected behavior |
|------|-------------------|
| No tasks | Home shows empty list (Assumption: no special empty illustration required v1) |
| All tasks filtered out | Empty list while filter active |
| Task with 0 subtasks | No expand control or expand shows empty |
| Subtask title only whitespace | Stripped/dropped on save |
| Duplicate rapid Save | Idempotent create (Assumption: disable button while saving) |
| Toggle filter while on Calendar | Filter applies on Home only (Assumption) |
| Schedule crosses midnight | Calendar day = local date of scheduledStart (OQ-3) |
| Block shorter than min height | Minimum block height on timeline (Assumption: per design implementation) |
| User closes app mid-edit | Unsaved detail edits lost v1 (Assumption) |
| GET task list empty after create | List refresh includes new task |
| Calendar day with no blocks | Empty timeline OK |
| Invalid category in API | 400 |
| scheduledEnd ≤ scheduledStart | 400 |

## Security & Permission

| Phase | Requirement |
|-------|-------------|
| v1 | No auth; device-only data |
| API P1 | TLS; optional API key; rate limit (Assumption: 100 req/min/dev) |
| API P2 | Bearer token; every task query filtered by userId; 401/403 on cross-user access |
| Data | No secrets in client; tokens in secure storage (Assumption: OS keychain) |

## Non-Functional Requirements

| Area | Requirement |
|------|-------------|
| Performance | Home list render < 1s for ≤500 tasks (Assumption); API p95 < 300ms read, < 500ms write (Assumption) |
| Reliability | API availability 99.5% target when hosted (Assumption) |
| Scalability | Single-user demo → thousands of tasks per user (Assumption) |
| Accessibility | VoiceOver labels on checkboxes and FAB (Assumption) |
| Localization | English UI v1 (Assumption) |
| Observability | Health check `/health`; structured logs on API (Assumption) |
| Compliance | No special regime v1 (Assumption) |

## Acceptance Criteria (representative)

- **AC-001 Create task:** Given user on Home, When they save a valid title, Then task appears in list and modal closes.
- **AC-002 Filter:** Given mixed categories, When user selects Work, Then only Work tasks show and chip shows selected state.
- **AC-003 Calendar block:** Given task scheduled 06:00–07:00 on selected day, When Calendar shows that day, Then one block in timeline.
- **AC-004 API persistence:** Given task service available, When user creates task and restarts app, Then task still present after GET `/tasks`.
- **AC-005 Validation:** Given empty title, When Save on create, Then task not created and user sees error.
- **AC-006 Detail 404:** Given deleted task id, When detail opened, Then user returned to previous screen without crash.

## Open Questions

> Decided 2026-06-03 — see §4-Week Execution Plan.

| # | Topic | Decision |
|---|-------|----------|
| OQ-1 | API subtask updates | Both: PATCH `.../subtasks/{id}` for Home toggles; full `subtasks[]` on task PATCH for detail Save |
| OQ-2 | "Today" date | Device local date in product; 26 Dec only for visual regression / API seed |
| OQ-3 | Midnight schedule | Calendar day = local date of scheduledStart |
| OQ-4 | Swipe delete | Confirm dialog before delete (Week 4 / R3) |
| OQ-5 | Detail close | Discard unsaved edits (no prompt in v1) |
| OQ-6 | Completed on Home | Keep visible; checkbox only until Checked list (FR-041) |
| OQ-7 | Analytics | None for R0–R2 |
| OQ-8 | Conflict policy | P1: last-write-wins, no 409; revisit at R4 if multi-device |

## Release Plan

| Milestone | Contents | Exit criteria |
|-----------|----------|---------------|
| R0 — v1 (current) | Home, Calendar, Create, Detail; local store; deferred frames not in default UX | AC-001–003 pass; HP-01–06; VIS-01–02 |
| R1 — API P1 | Task service + app integration; seed data | AC-004, ERR-* API tests pass |
| R2 — API P2 | Auth + per-user isolation | Security cases; 401/403 tests |
| R3 — Deferred UI | Swipe delete (W4), then Dates, Checked list | FR-042, then FR-040–041 |
| R4 — Enhancements | Schedule on create, offline (optional) | FR-043; OQ-8 revisit |

See [QA test cases](../qa/test-cases.md) and [architecture](../architecture/architecture.md).
