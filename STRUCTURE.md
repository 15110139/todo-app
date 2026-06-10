# STRUCTURE.md — Repository Layout

> **This repo:** mobile client (`todo-app`). Backend: `todo-app-api` (separate repo). See [ADR 0002](docs/adr/0002-doc-ownership.md).

> Update when files are added. Empty folders use `.gitkeep`.

```text
todo-app/
├─ app/
│  ├─ (tabs)/
│  │  ├─ _layout.tsx
│  │  ├─ index.tsx          # Home placeholder
│  │  └─ calendar.tsx       # Calendar placeholder
│  ├─ _layout.tsx           # Root: RepositoryProvider + store hydrate
│  ├─ +html.tsx
│  └─ +not-found.tsx
├─ src/
│  ├─ data/
│  │  ├─ seedTasks.ts
│  │  └─ __tests__/seedTasks.test.ts
│  ├─ hooks/
│  │  └─ useTaskRepository.ts
│  ├─ providers/
│  │  └─ RepositoryProvider.tsx
│  ├─ repositories/
│  │  ├─ TaskRepository.ts
│  │  ├─ InMemoryTaskRepository.ts
│  │  └─ __tests__/InMemoryTaskRepository.test.ts
│  ├─ stores/
│  │  ├─ taskStore.ts
│  │  └─ __tests__/taskStore.test.ts
│  ├─ types/
│  │  ├─ task.ts
│  │  └─ __tests__/task.test.ts
│  └─ utils/
│     └─ formatToday.ts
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
