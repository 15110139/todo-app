# Todo App (mobile)

A personal mobile todo application: task lists with life-area filters, subtasks, and a day calendar with timed blocks. This context applies to the **mobile repo**; the task API is a separate backend repo.

> **Repo layout:** [STRUCTURE.md](STRUCTURE.md)

## Language

**Task**:
A single todo item with a required title, optional category, optional schedule, and optional subtasks.
_Avoid_: Item, todo, entry

**Subtask**:
A checklist step owned by exactly one Task.
_Avoid_: Step, child task

**Category**:
An optional life-area tag on a Task: `health`, `work`, or `mentalHealth`.
_Avoid_: Tag, label, bucket (when meaning category)

**Others**:
The filter bucket for Tasks with no Category — not a category value itself.
_Avoid_: Uncategorized (in user-facing copy unless design says otherwise)

**Schedule**:
A time range (`scheduledStart` + `scheduledEnd`) that places a Task on the Calendar timeline for one local day.
_Avoid_: Event, appointment

**Calendar day**:
The local date of a Task's `scheduledStart`; determines which day strip cell shows the block.
_Avoid_: Due date (deferred FR-040)

**Task row**:
The tappable title area on Home that opens Task detail — distinct from the expand control and checkbox.
_Avoid_: Row (when meaning the whole list item including controls)

**Expand control**:
The chevron on Home that toggles inline Subtasks without leaving the list.
_Avoid_: Disclose, accordion (in domain language)

**Empty state**:
Text shown when a list or timeline has nothing to render — not an error.
_Avoid_: Placeholder, zero state

## Relationships

- A **Task** has zero or more **Subtasks**
- A **Task** has at most one **Category** (or none → **Others** filter)
- A **Task** with a **Schedule** appears as one block on the **Calendar day** matching `scheduledStart`

## Example dialogue

> **Dev:** "When I filter by **Others**, do I see Tasks that have `category: null` or Tasks tagged 'others'?"
> **Domain expert:** "Null only. **Others** is the filter name for uncategorized Tasks — it's never stored as a category value."

> **Dev:** "If I tap the **Task row**, do subtasks expand inline?"
> **Domain expert:** "No — **Task row** opens detail. Only the **Expand control** toggles inline subtasks on Home."

## Flagged ambiguities

_(none)_

## Where to start

1. [AGENTS.md](AGENTS.md)
2. [docs/prd/PRD.md](docs/prd/PRD.md)
3. Implement [ticket 001](docs/tickets/001-r0-expo-scaffold.md) first
