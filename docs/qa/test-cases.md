# QA Test Cases

> Extracted from [PRD](../prd/PRD.md) §QA Test Cases.

## Happy path

| ID | Case |
|----|------|
| HP-01 | Create task with category and subtasks → appears on Home |
| HP-02 | Filter each category + Others + clear filter |
| HP-03 | Complete task and subtask on Home |
| HP-04 | Edit task in detail → reflects on Home |
| HP-05 | Calendar block tap → detail → save |
| HP-06 | Tab switch Home ↔ Calendar preserves data |

## Validation

| ID | Case |
|----|------|
| VAL-01 | Save create with blank title blocked |
| VAL-02 | Whitespace-only title blocked |
| VAL-03 | API rejects invalid category (when live) |

## Error / API

| ID | Case |
|----|------|
| ERR-01 | GET `/tasks` 500 → user message + retry |
| ERR-02 | PATCH 404 on detail save → navigate back |
| ERR-03 | POST 400 → field errors displayed |

## Edge

| ID | Case |
|----|------|
| EDGE-01 | Empty task list on Home |
| EDGE-02 | Filter with zero matches |
| EDGE-03 | Task without subtasks — no expand issues |
| EDGE-04 | Calendar day with no scheduled tasks |

## Regression (v1 visual)

| ID | Case |
|----|------|
| VIS-01 | Home vs baseline `home.png` (Maestro when enabled) |
| VIS-02 | Calendar vs `calendar.png` |

## Deferred (when built)

| ID | Case |
|----|------|
| DEF-01 | Due date on row |
| DEF-02 | Strikethrough completed |
| DEF-03 | Swipe delete |
