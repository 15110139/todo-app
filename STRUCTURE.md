# STRUCTURE.md — Repository Layout

> **This repo:** mobile client (`todo-app`). Backend: `todo-app-api` (separate repo). See [ADR 0002](docs/adr/0002-doc-ownership.md).

> Update when files are added. Empty folders use `.gitkeep`.

```text
todo-app/
├─ .github/
│  └─ PULL_REQUEST_TEMPLATE.md
├─ app/
│  ├─ (tabs)/
│  │  ├─ _layout.tsx
│  │  ├─ index.tsx          # Home list + filters
│  │  └─ calendar.tsx       # Calendar tab
│  ├─ create.tsx              # Create task modal
│  ├─ task/
│  │  └─ [id].tsx           # Task detail
│  ├─ sign-in.tsx           # Bearer token sign-in (R2)
│  ├─ _layout.tsx           # Root: RepositoryProvider + AuthProvider + hydrate
│  ├─ +html.tsx
│  └─ +not-found.tsx
├─ src/
│  ├─ api/
│  │  ├─ client.ts
│  │  ├─ types.ts
│  │  └─ __tests__/client.test.ts
│  ├─ auth/
│  │  ├─ constants.ts
│  │  ├─ tokenStorage.ts
│  │  ├─ unauthorized.ts
│  │  └─ __tests__/tokenStorage.test.ts
│  ├─ config/
│  │  ├─ api.ts
│  │  ├─ calendar.ts
│  │  └─ __tests__/api.test.ts
│  ├─ components/
│  │  ├─ calendar/
│  │  │  ├─ CalendarEmptyState.tsx
│  │  │  ├─ DateStrip.tsx
│  │  │  ├─ ScheduleBlock.tsx
│  │  │  └─ Timeline.tsx
│  │  ├─ create/
│  │  │  ├─ CategoryPills.tsx
│  │  │  ├─ CreateTaskForm.tsx
│  │  │  ├─ ScheduleFields.tsx
│  │  │  └─ SubtaskFields.tsx
│  │  ├─ detail/
│  │  │  └─ TaskDetailForm.tsx
│  │  ├─ common/
│  │  │  └─ ApiErrorBanner.tsx
│  │  └─ home/
│  │     ├─ CategoryFilterGrid.tsx
│  │     ├─ HomeEmptyState.tsx
│  │     ├─ HomeFab.tsx
│  │     ├─ HomeHeader.tsx
│  │     ├─ TaskList.tsx
│  │     └─ TaskRow.tsx
│  ├─ data/
│  │  ├─ seedTasks.ts
│  │  └─ __tests__/seedTasks.test.ts
│  ├─ hooks/
│  │  ├─ useCreateTask.ts
│  │  ├─ useDeleteTask.ts
│  │  ├─ useHomeTaskActions.ts
│  │  ├─ useOptimisticTasks.ts
│  │  ├─ useTaskRepository.ts
│  │  └─ useUpdateTask.ts
│  ├─ providers/
│  │  ├─ AuthProvider.tsx
│  │  └─ RepositoryProvider.tsx
│  ├─ repositories/
│  │  ├─ TaskRepository.ts
│  │  ├─ ApiTaskRepository.ts
│  │  ├─ InMemoryTaskRepository.ts
│  │  ├─ createTaskRepository.ts
│  │  └─ __tests__/
│  ├─ stores/
│  │  ├─ authStore.ts
│  │  ├─ taskStore.ts
│  │  ├─ uiStore.ts
│  │  └─ __tests__/
│  ├─ types/
│  │  ├─ task.ts
│  │  └─ __tests__/task.test.ts
│  └─ utils/
│     ├─ formatDueDate.ts
│     ├─ formatToday.ts
│     ├─ homeFilters.ts
│     ├─ scheduleLayout.ts
│     ├─ scheduleValidation.ts
│     ├─ taskValidation.ts
│     └─ __tests__/
├─ .maestro/flows/
│  ├─ calendar-visual.yaml
│  └─ home-visual.yaml
├─ assets/
├─ docs/
│  ├─ prd/
│  │  ├─ PRD.md
│  │  └─ Todo-App-PRD-source.pdf
│  ├─ architecture/
│  │  └─ architecture.md
│  ├─ specs/
│  │  ├─ api-contract.md
│  │  ├─ empty-states.md
│  │  └─ home-interactions.md
│  ├─ adr/
│  │  ├─ 0001-two-repositories.md
│  │  ├─ 0002-doc-ownership.md
│  │  ├─ 0003-react-native-expo.md
│  │  └─ 0004-zustand-repository-pattern.md
│  ├─ superpowers/plans/
│  │  └─ 2026-06-10-r0-expo-scaffold.md
│  ├─ tickets/
│  │  ├─ 001-r0-expo-scaffold.md
│  │  ├─ 002-r0-home-list.md
│  │  ├─ 003-r0-create-detail.md
│  │  ├─ 004-r0-calendar.md
│  │  ├─ 005-r1-api-integration.md
│  │  ├─ 006-r2-auth-client.md
│  │  ├─ 007-r3-swipe-delete.md
│  │  ├─ 008-r3-due-dates.md
│  │  ├─ 009-r3-checked-list.md
│  │  └─ 010-r4-schedule-on-create.md
│  └─ qa/
│     └─ test-cases.md
├─ .env.example
├─ .eslintrc.js
├─ babel.config.js
├─ jest.config.js
├─ package.json
├─ app.json
├─ tsconfig.json
├─ .gitignore
├─ AGENTS.md
├─ STRUCTURE.md
├─ CONTEXT.md
├─ CODING_RULES.md
└─ README.md
```
