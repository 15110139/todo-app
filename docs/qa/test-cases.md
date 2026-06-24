# QA Test Cases

> Extracted from [PRD](../prd/PRD.md) §QA Test Cases and expanded for Jira KAN-8.
>
> Usage: fill `Actual result`, `Status`, `Evidence`, and `Bug/decision link` during each QA run. Use `Pass`, `Fail`, `Blocked`, or `N/A` for status.

## Release sign-off rules

| Release scope | Sign-off requirement | Actual result | Status | Evidence | Bug/decision link |
|---------------|----------------------|---------------|--------|----------|-------------------|
| R0 | 0 P0 failures across HP-01 to HP-06, EDGE-01 to EDGE-04, and enabled VIS checks. | TBD | TBD | TBD | TBD |
| R1 | AC-004 persistence evidence: create task → restart app/service → task still present. | TBD | TBD | TBD | TBD |
| R2 | Auth evidence covers 401, 403, and cross-user isolation. | TBD | TBD | TBD | TBD |

## Happy path

| ID | Case | Expected result | Actual result | Status | Evidence | Bug/decision link |
|----|------|-----------------|---------------|--------|----------|-------------------|
| HP-01 | Create task with category and subtasks. | Task is saved, modal closes, task appears on Home with selected category and subtasks available. | TBD | TBD | TBD | TBD |
| HP-02 | Filter each category + Others + clear filter. | Health, Work, Mental Health, and Others filters show only matching tasks; tapping active filter clears it and shows all tasks. | TBD | TBD | TBD | TBD |
| HP-03 | Complete task and subtask on Home. | Task checkbox toggles task completion; subtask checkbox toggles subtask completion without opening detail. | TBD | TBD | TBD | TBD |
| HP-04 | Edit task in detail. | Updated task title/subtasks are saved and reflected on Home after returning. | TBD | TBD | TBD | TBD |
| HP-05 | Calendar block tap → detail → save. | Tapping a scheduled Calendar block opens detail; saved edits persist and Calendar remains stable. | TBD | TBD | TBD | TBD |
| HP-06 | Tab switch Home ↔ Calendar preserves data. | Switching tabs does not lose created/edited task state. | TBD | TBD | TBD | TBD |

## Validation

| ID | Case | Expected result | Actual result | Status | Evidence | Bug/decision link |
|----|------|-----------------|---------------|--------|----------|-------------------|
| VAL-01 | Save create with blank title. | Save is blocked; user sees a clear title-required validation message; no task is created. | TBD | TBD | TBD | TBD |
| VAL-02 | Save create with whitespace-only title. | Whitespace is treated as empty; save is blocked; no task is created. | TBD | TBD | TBD | TBD |
| VAL-03 | API rejects invalid category when live API is enabled. | API returns 400 validation error; app shows clear error; task state remains safe. | TBD | TBD | TBD | TBD |

## Error / API

| ID | Case | Expected result | Actual result | Status | Evidence | Bug/decision link |
|----|------|-----------------|---------------|--------|----------|-------------------|
| ERR-01 | GET `/tasks` returns 500. | User sees a clear error message and can retry; app does not crash. | TBD | TBD | TBD | TBD |
| ERR-02 | PATCH detail save returns 404. | User sees a clear error; app navigates or recovers to a safe state without silently losing unrelated tasks. | TBD | TBD | TBD | TBD |
| ERR-03 | POST create returns 400. | Field/API errors are displayed; invalid task is not added locally as saved. | TBD | TBD | TBD | TBD |

## Edge

| ID | Case | Expected result | Actual result | Status | Evidence | Bug/decision link |
|----|------|-----------------|---------------|--------|----------|-------------------|
| EDGE-01 | Empty task list on Home. | Home shows `No tasks yet` and `Tap + to add your first task`. | TBD | TBD | TBD | TBD |
| EDGE-02 | Filter with zero matches. | Home shows `No tasks in this category` and `Try another filter or add a task`. | TBD | TBD | TBD | TBD |
| EDGE-03 | Task without subtasks. | No expand issues: expand control is hidden/disabled and row/detail behavior still works. | TBD | TBD | TBD | TBD |
| EDGE-04 | Calendar day with no scheduled tasks. | Calendar keeps the date strip and 06:00-18:00 timeline visible and shows `Nothing scheduled`. | TBD | TBD | TBD | TBD |

## Regression / visual

| ID | Case | Expected result | Actual result | Status | Evidence | Bug/decision link |
|----|------|-----------------|---------------|--------|----------|-------------------|
| VIS-01 | Home vs baseline `home.png` using Maestro when enabled. | Home layout matches accepted baseline or differences are explicitly approved. | TBD | TBD | TBD | TBD |
| VIS-02 | Calendar vs `calendar.png` using Maestro when enabled. | Calendar layout matches accepted baseline or differences are explicitly approved. | TBD | TBD | TBD | TBD |

## Deferred / feature-specific

| ID | Case | Expected result | Actual result | Status | Evidence | Bug/decision link |
|----|------|-----------------|---------------|--------|----------|-------------------|
| DEF-01 | Due date on row when R3 due dates are built. | Due date renders according to approved R3 design and does not conflict with schedule display. | TBD | TBD | TBD | TBD |
| DEF-02 | Checked-list treatment when R3 checked-list UI is built. | Completed visual treatment follows approved design and remains accessible. | TBD | TBD | TBD | TBD |
| DEF-03 | Swipe delete confirm path when KAN-7 is built. | Swipe reveals delete action; cancel keeps task; confirm deletes task; API failure keeps/restores row and shows error. | TBD | TBD | TBD | TBD |

## Auth / security

| ID | Case | Expected result | Actual result | Status | Evidence | Bug/decision link |
|----|------|-----------------|---------------|--------|----------|-------------------|
| SEC-01 | Missing/expired token against protected API. | API returns 401/403; app routes to sign-in or shows clear auth recovery state. | TBD | TBD | TBD | TBD |
| SEC-02 | User A attempts to access User B task. | API denies access; User B data is never rendered for User A. | TBD | TBD | TBD | TBD |
| SEC-03 | Sign out clears local auth state. | Token is removed from secure storage; protected API requests require re-authentication. | TBD | TBD | TBD | TBD |
