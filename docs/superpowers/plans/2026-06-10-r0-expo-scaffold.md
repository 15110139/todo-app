# R0 Expo Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bootstrap the mobile repo with Expo Router tabs (Home ↔ Calendar), domain types, `TaskRepository` + in-memory seed data, and Zustand wiring so tab switches preserve session state.

**Architecture:** Expo Router file-based tabs under `app/(tabs)/`. Screens read tasks via a Zustand store hydrated once from `InMemoryTaskRepository`. Repository interface is the R1 swap boundary (ADR 0004). Seed tasks include 26 Dec 2024 scheduled examples for calendar QA (OQ-2); Home uses device-local “today” label only.

**Tech Stack:** Expo SDK 53, Expo Router 5, React Native, TypeScript (strict), Zustand 5, Jest + jest-expo

**Spec refs:** [Ticket 001](../../tickets/001-r0-expo-scaffold.md), [ADR 0003](../../adr/0003-react-native-expo.md), [ADR 0004](../../adr/0004-zustand-repository-pattern.md), [PRD §Business Rules](../../prd/PRD.md)

---

## File map (created or modified)

| Path | Responsibility |
|------|----------------|
| `package.json` | Scripts: `start`, `ios`, `typecheck`, `test`, `lint` |
| `app.json` | Expo config; `scheme`, `plugins: ["expo-router"]` |
| `tsconfig.json` | Strict TS; path alias `@/*` → project root |
| `babel.config.js` | `babel-preset-expo` + `expo-router/babel` |
| `jest.config.js` | `jest-expo` preset; test `src/**` |
| `app/_layout.tsx` | Root stack; mounts `RepositoryProvider` + hydrates store |
| `app/(tabs)/_layout.tsx` | Tab bar: Home, Calendar |
| `app/(tabs)/index.tsx` | Home placeholder — shows task count + today label |
| `app/(tabs)/calendar.tsx` | Calendar placeholder — shows scheduled count for selected stub day |
| `src/types/task.ts` | `Task`, `Subtask`, `TaskCategory`, input DTOs |
| `src/data/seedTasks.ts` | `createSeedTasks()` — mixed categories + 26 Dec 2024 schedule |
| `src/repositories/TaskRepository.ts` | Interface all screens/hooks use |
| `src/repositories/InMemoryTaskRepository.ts` | Session in-memory impl |
| `src/providers/RepositoryProvider.tsx` | React context for repository singleton |
| `src/hooks/useTaskRepository.ts` | `useTaskRepository()` hook |
| `src/stores/taskStore.ts` | Zustand: tasks[], `hydrate`, selectors |
| `src/utils/formatToday.ts` | Device-local today string for Home header |
| `src/repositories/__tests__/InMemoryTaskRepository.test.ts` | Repository unit tests |
| `src/data/__tests__/seedTasks.test.ts` | Seed data unit tests |
| `STRUCTURE.md` | Add `app/`, `src/` tree after scaffold |

**Out of scope (tickets 002–004):** Full Home/Calendar UI, filters, FAB, Maestro, NativeWind, API client.

---

### Task 1: Initialize Expo project in non-empty repo

**Files:**
- Create: `_scaffold/` (temporary), then move to repo root
- Create: `package.json`, `app.json`, `tsconfig.json`, `babel.config.js`, `.gitignore` (merge)

The repo root already contains `docs/`. `create-expo-app` refuses non-empty directories, so scaffold in a temp folder and merge.

- [ ] **Step 1: Scaffold Expo tabs template**

```bash
cd /Users/buiminhtien/Documents/todo-app
npx create-expo-app@latest _scaffold --template tabs --yes
```

Expected: `_scaffold/` created with `app/`, `package.json`, `app.json`, `tsconfig.json`, `babel.config.js`, `assets/`.

- [ ] **Step 2: Merge scaffold into repo root**

```bash
cp -R _scaffold/app _scaffold/assets _scaffold/package.json _scaffold/app.json \
  _scaffold/tsconfig.json _scaffold/babel.config.js .
rm -rf _scaffold
```

- [ ] **Step 3: Merge `.gitignore`**

Append to root `.gitignore` (keep existing entries):

```gitignore
.expo/
expo-env.d.ts
```

- [ ] **Step 4: Install dependencies**

```bash
npm install
```

Expected: `node_modules/` created; no errors.

- [ ] **Step 5: Verify Expo starts (smoke)**

```bash
npx expo start --ios --non-interactive &
sleep 15
kill %1 2>/dev/null || true
```

Expected: Metro bundler starts without config errors. (Manual: simulator shows default tabs.)

- [ ] **Step 6: Commit**

```bash
git add app/ assets/ package.json package-lock.json app.json tsconfig.json babel.config.js .gitignore
git commit -m "chore: init Expo tabs template"
```

---

### Task 2: Domain types

**Files:**
- Create: `src/types/task.ts`

- [ ] **Step 1: Write failing test for type guards / shape**

Create `src/types/__tests__/task.test.ts`:

```typescript
import type { Task, TaskCategory } from '../task';

const CATEGORIES: TaskCategory[] = ['health', 'work', 'mentalHealth'];

describe('Task types', () => {
  it('accepts valid category union', () => {
    expect(CATEGORIES).toHaveLength(3);
  });

  it('Task shape includes required fields', () => {
    const task: Task = {
      id: '1',
      title: 'Morning run',
      completed: false,
      subtasks: [],
      createdAt: '2024-12-26T08:00:00.000Z',
      updatedAt: '2024-12-26T08:00:00.000Z',
    };
    expect(task.title).toBe('Morning run');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- src/types/__tests__/task.test.ts 2>&1 | head -20
```

Expected: FAIL — module `../task` not found (Jest not configured yet is also OK; note and continue to Step 3–4).

- [ ] **Step 3: Add Jest config and devDependency**

Create `jest.config.js`:

```javascript
module.exports = {
  preset: 'jest-expo',
  testMatch: ['**/__tests__/**/*.test.ts?(x)'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
};
```

Add to `package.json` `scripts`:

```json
"test": "jest",
"typecheck": "tsc --noEmit"
```

```bash
npm install --save-dev jest jest-expo @types/jest
```

Add to `tsconfig.json` `compilerOptions`:

```json
"strict": true,
"paths": { "@/*": ["./*"] }
```

- [ ] **Step 4: Implement types**

Create `src/types/task.ts`:

```typescript
export type TaskCategory = 'health' | 'work' | 'mentalHealth';

export type Subtask = {
  id: string;
  title: string;
  completed: boolean;
};

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  category?: TaskCategory;
  dueDate?: string;
  subtasks: Subtask[];
  scheduledStart?: string;
  scheduledEnd?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateTaskInput = {
  title: string;
  category?: TaskCategory;
  subtasks?: Array<{ title: string }>;
  scheduledStart?: string;
  scheduledEnd?: string;
  dueDate?: string;
};

export type UpdateTaskInput = Partial<{
  title: string;
  completed: boolean;
  category: TaskCategory | null;
  subtasks: Subtask[];
  scheduledStart: string | null;
  scheduledEnd: string | null;
  dueDate: string | null;
}>;

export type UpdateSubtaskInput = Partial<{
  title: string;
  completed: boolean;
}>;
```

- [ ] **Step 5: Run tests**

```bash
npm test -- src/types/__tests__/task.test.ts
```

Expected: PASS

- [ ] **Step 6: Run typecheck**

```bash
npm run typecheck
```

Expected: PASS (no errors)

- [ ] **Step 7: Commit**

```bash
git add src/types/ jest.config.js package.json package-lock.json tsconfig.json
git commit -m "feat: add Task domain types and jest setup"
```

---

### Task 3: Seed data (26 Dec 2024 + mixed categories)

**Files:**
- Create: `src/data/seedTasks.ts`
- Test: `src/data/__tests__/seedTasks.test.ts`

- [ ] **Step 1: Write failing seed tests**

Create `src/data/__tests__/seedTasks.test.ts`:

```typescript
import { createSeedTasks, DEMO_CALENDAR_DATE } from '../seedTasks';

describe('createSeedTasks', () => {
  it('returns at least 4 tasks', () => {
    const tasks = createSeedTasks();
    expect(tasks.length).toBeGreaterThanOrEqual(4);
  });

  it('includes tasks for each category plus uncategorized', () => {
    const tasks = createSeedTasks();
    const categories = new Set(tasks.map((t) => t.category ?? 'none'));
    expect(categories.has('health')).toBe(true);
    expect(categories.has('work')).toBe(true);
    expect(categories.has('mentalHealth')).toBe(true);
    expect(categories.has('none')).toBe(true);
  });

  it('includes a task scheduled on DEMO_CALENDAR_DATE', () => {
    const tasks = createSeedTasks();
    const scheduled = tasks.filter(
      (t) =>
        t.scheduledStart &&
        t.scheduledStart.startsWith(DEMO_CALENDAR_DATE)
    );
    expect(scheduled.length).toBeGreaterThanOrEqual(1);
    scheduled.forEach((t) => {
      expect(t.scheduledEnd).toBeDefined();
      expect(t.scheduledEnd! > t.scheduledStart!).toBe(true);
    });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- src/data/__tests__/seedTasks.test.ts
```

Expected: FAIL — `createSeedTasks` not defined

- [ ] **Step 3: Implement seed data**

Create `src/data/seedTasks.ts`:

```typescript
import type { Task } from '@/src/types/task';

/** Fixed date for calendar visual regression / API seed (OQ-2). */
export const DEMO_CALENDAR_DATE = '2024-12-26';

const iso = (date: string, time: string): string =>
  new Date(`${date}T${time}:00`).toISOString();

export const createSeedTasks = (): Task[] => {
  const base = DEMO_CALENDAR_DATE;
  const now = new Date().toISOString();

  return [
    {
      id: 'seed-health-1',
      title: 'Morning meditation',
      completed: false,
      category: 'health',
      subtasks: [
        { id: 'seed-health-1-s1', title: '5 min breathing', completed: false },
      ],
      scheduledStart: iso(base, '06:00'),
      scheduledEnd: iso(base, '06:30'),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-work-1',
      title: 'Team standup',
      completed: false,
      category: 'work',
      subtasks: [],
      scheduledStart: iso(base, '09:00'),
      scheduledEnd: iso(base, '09:30'),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-mental-1',
      title: 'Journal',
      completed: true,
      category: 'mentalHealth',
      subtasks: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-other-1',
      title: 'Buy groceries',
      completed: false,
      subtasks: [
        { id: 'seed-other-1-s1', title: 'Milk', completed: false },
        { id: 'seed-other-1-s2', title: 'Eggs', completed: false },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-health-2',
      title: 'Evening walk',
      completed: false,
      category: 'health',
      subtasks: [],
      scheduledStart: iso(base, '17:00'),
      scheduledEnd: iso(base, '17:45'),
      createdAt: now,
      updatedAt: now,
    },
  ];
};
```

- [ ] **Step 4: Run tests**

```bash
npm test -- src/data/__tests__/seedTasks.test.ts
```

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat: add seed tasks with demo calendar date"
```

---

### Task 4: TaskRepository interface + InMemoryTaskRepository

**Files:**
- Create: `src/repositories/TaskRepository.ts`
- Create: `src/repositories/InMemoryTaskRepository.ts`
- Test: `src/repositories/__tests__/InMemoryTaskRepository.test.ts`

- [ ] **Step 1: Write failing repository tests**

Create `src/repositories/__tests__/InMemoryTaskRepository.test.ts`:

```typescript
import { InMemoryTaskRepository } from '../InMemoryTaskRepository';
import { DEMO_CALENDAR_DATE } from '@/src/data/seedTasks';

describe('InMemoryTaskRepository', () => {
  it('listTasks returns seed tasks', async () => {
    const repo = new InMemoryTaskRepository();
    const tasks = await repo.listTasks();
    expect(tasks.length).toBeGreaterThanOrEqual(4);
  });

  it('getTask returns task by id', async () => {
    const repo = new InMemoryTaskRepository();
    const tasks = await repo.listTasks();
    const first = tasks[0];
    const found = await repo.getTask(first.id);
    expect(found?.id).toBe(first.id);
  });

  it('getTask returns null for unknown id', async () => {
    const repo = new InMemoryTaskRepository();
    const found = await repo.getTask('does-not-exist');
    expect(found).toBeNull();
  });

  it('createTask appends to in-memory list', async () => {
    const repo = new InMemoryTaskRepository();
    const before = (await repo.listTasks()).length;
    const created = await repo.createTask({ title: 'New task' });
    const after = await repo.listTasks();
    expect(after.length).toBe(before + 1);
    expect(created.title).toBe('New task');
  });

  it('listTasks returns same instance data after tab-switch simulation', async () => {
    const repo = new InMemoryTaskRepository();
    const first = await repo.listTasks();
    const second = await repo.listTasks();
    expect(first).toBe(second);
  });

  it('scheduled tasks include demo calendar date', async () => {
    const repo = new InMemoryTaskRepository();
    const tasks = await repo.listTasks();
    const onDemoDay = tasks.some(
      (t) => t.scheduledStart?.startsWith(DEMO_CALENDAR_DATE)
    );
    expect(onDemoDay).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- src/repositories/__tests__/InMemoryTaskRepository.test.ts
```

Expected: FAIL — module not found

- [ ] **Step 3: Define TaskRepository interface**

Create `src/repositories/TaskRepository.ts`:

```typescript
import type {
  CreateTaskInput,
  Subtask,
  Task,
  UpdateSubtaskInput,
  UpdateTaskInput,
} from '@/src/types/task';

export interface TaskRepository {
  listTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task | null>;
  createTask(input: CreateTaskInput): Promise<Task>;
  updateTask(id: string, input: UpdateTaskInput): Promise<Task>;
  deleteTask(id: string): Promise<void>;
  updateSubtask(
    taskId: string,
    subtaskId: string,
    input: UpdateSubtaskInput
  ): Promise<Subtask>;
}
```

- [ ] **Step 4: Implement InMemoryTaskRepository**

Create `src/repositories/InMemoryTaskRepository.ts`:

```typescript
import { createSeedTasks } from '@/src/data/seedTasks';
import type {
  CreateTaskInput,
  Subtask,
  Task,
  UpdateSubtaskInput,
  UpdateTaskInput,
} from '@/src/types/task';
import type { TaskRepository } from './TaskRepository';

const newId = (): string =>
  `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[];

  constructor(seed = createSeedTasks()) {
    this.tasks = seed;
  }

  async listTasks(): Promise<Task[]> {
    return this.tasks;
  }

  async getTask(id: string): Promise<Task | null> {
    return this.tasks.find((t) => t.id === id) ?? null;
  }

  async createTask(input: CreateTaskInput): Promise<Task> {
    const now = new Date().toISOString();
    const task: Task = {
      id: newId(),
      title: input.title.trim(),
      completed: false,
      category: input.category,
      dueDate: input.dueDate,
      subtasks: (input.subtasks ?? []).map((s, i) => ({
        id: `${newId()}-sub-${i}`,
        title: s.title.trim(),
        completed: false,
      })),
      scheduledStart: input.scheduledStart,
      scheduledEnd: input.scheduledEnd,
      createdAt: now,
      updatedAt: now,
    };
    this.tasks = [...this.tasks, task];
    return task;
  }

  async updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error(`Task not found: ${id}`);
    }
    const current = this.tasks[index];
    const updated: Task = {
      ...current,
      ...input,
      category: input.category === null ? undefined : input.category ?? current.category,
      dueDate: input.dueDate === null ? undefined : input.dueDate ?? current.dueDate,
      scheduledStart:
        input.scheduledStart === null
          ? undefined
          : input.scheduledStart ?? current.scheduledStart,
      scheduledEnd:
        input.scheduledEnd === null
          ? undefined
          : input.scheduledEnd ?? current.scheduledEnd,
      updatedAt: new Date().toISOString(),
    };
    this.tasks = this.tasks.map((t) => (t.id === id ? updated : t));
    return updated;
  }

  async deleteTask(id: string): Promise<void> {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  async updateSubtask(
    taskId: string,
    subtaskId: string,
    input: UpdateSubtaskInput
  ): Promise<Subtask> {
    const task = await this.getTask(taskId);
    if (!task) {
      throw new Error(`Task not found: ${taskId}`);
    }
    const subtask = task.subtasks.find((s) => s.id === subtaskId);
    if (!subtask) {
      throw new Error(`Subtask not found: ${subtaskId}`);
    }
    const updatedSubtask: Subtask = { ...subtask, ...input };
    await this.updateTask(taskId, {
      subtasks: task.subtasks.map((s) =>
        s.id === subtaskId ? updatedSubtask : s
      ),
    });
    return updatedSubtask;
  }
}
```

- [ ] **Step 5: Run tests**

```bash
npm test -- src/repositories/__tests__/InMemoryTaskRepository.test.ts
```

Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/repositories/
git commit -m "feat: add TaskRepository and in-memory implementation"
```

---

### Task 5: Zustand store + repository provider

**Files:**
- Create: `src/stores/taskStore.ts`
- Create: `src/providers/RepositoryProvider.tsx`
- Create: `src/hooks/useTaskRepository.ts`
- Test: `src/stores/__tests__/taskStore.test.ts`

- [ ] **Step 1: Install Zustand**

```bash
npm install zustand
```

- [ ] **Step 2: Write failing store test**

Create `src/stores/__tests__/taskStore.test.ts`:

```typescript
import { useTaskStore } from '../taskStore';
import { InMemoryTaskRepository } from '@/src/repositories/InMemoryTaskRepository';

describe('taskStore', () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [], isHydrated: false });
  });

  it('hydrate loads tasks from repository', async () => {
    const repo = new InMemoryTaskRepository();
    await useTaskStore.getState().hydrate(repo);
    const tasks = useTaskStore.getState().tasks;
    expect(tasks.length).toBeGreaterThanOrEqual(4);
    expect(useTaskStore.getState().isHydrated).toBe(true);
  });

  it('second hydrate call is no-op when already hydrated', async () => {
    const repo = new InMemoryTaskRepository();
    await useTaskStore.getState().hydrate(repo);
    const first = useTaskStore.getState().tasks;
    await useTaskStore.getState().hydrate(repo);
    expect(useTaskStore.getState().tasks).toBe(first);
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

```bash
npm test -- src/stores/__tests__/taskStore.test.ts
```

Expected: FAIL

- [ ] **Step 4: Implement store**

Create `src/stores/taskStore.ts`:

```typescript
import { create } from 'zustand';
import type { Task } from '@/src/types/task';
import type { TaskRepository } from '@/src/repositories/TaskRepository';

type TaskStoreState = {
  tasks: Task[];
  isHydrated: boolean;
  hydrate: (repository: TaskRepository) => Promise<void>;
};

export const useTaskStore = create<TaskStoreState>((set, get) => ({
  tasks: [],
  isHydrated: false,
  hydrate: async (repository) => {
    if (get().isHydrated) {
      return;
    }
    const tasks = await repository.listTasks();
    set({ tasks, isHydrated: true });
  },
}));

export const selectTasks = (state: TaskStoreState): Task[] => state.tasks;
export const selectTaskCount = (state: TaskStoreState): number => state.tasks.length;
export const selectIsHydrated = (state: TaskStoreState): boolean => state.isHydrated;
```

- [ ] **Step 5: Implement provider + hook**

Create `src/hooks/useTaskRepository.ts`:

```typescript
import { useContext } from 'react';
import { RepositoryContext } from '@/src/providers/RepositoryProvider';
import type { TaskRepository } from '@/src/repositories/TaskRepository';

export const useTaskRepository = (): TaskRepository => {
  const repo = useContext(RepositoryContext);
  if (!repo) {
    throw new Error('useTaskRepository must be used within RepositoryProvider');
  }
  return repo;
};
```

Create `src/providers/RepositoryProvider.tsx`:

```typescript
import React, { createContext, useMemo } from 'react';
import { InMemoryTaskRepository } from '@/src/repositories/InMemoryTaskRepository';
import type { TaskRepository } from '@/src/repositories/TaskRepository';

export const RepositoryContext = createContext<TaskRepository | null>(null);

type Props = {
  children: React.ReactNode;
  repository?: TaskRepository;
};

export const RepositoryProvider = ({ children, repository }: Props) => {
  const value = useMemo(
    () => repository ?? new InMemoryTaskRepository(),
    [repository]
  );

  return (
    <RepositoryContext.Provider value={value}>
      {children}
    </RepositoryContext.Provider>
  );
};
```

- [ ] **Step 6: Run store tests**

```bash
npm test -- src/stores/__tests__/taskStore.test.ts
```

Expected: PASS

- [ ] **Step 7: Commit**

```bash
git add src/stores/ src/providers/ src/hooks/ package.json package-lock.json
git commit -m "feat: add zustand task store and repository provider"
```

---

### Task 6: Wire root layout + tab screens (placeholders)

**Files:**
- Modify: `app/_layout.tsx`
- Modify: `app/(tabs)/_layout.tsx`
- Modify: `app/(tabs)/index.tsx`
- Modify: `app/(tabs)/calendar.tsx`
- Create: `src/utils/formatToday.ts`

- [ ] **Step 1: Add formatToday utility**

Create `src/utils/formatToday.ts`:

```typescript
export const formatTodayLabel = (): string => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
};
```

- [ ] **Step 2: Update root layout — provider + hydrate once**

Replace `app/_layout.tsx`:

```tsx
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { RepositoryProvider } from '@/src/providers/RepositoryProvider';
import { useTaskRepository } from '@/src/hooks/useTaskRepository';
import { useTaskStore } from '@/src/stores/taskStore';

const StoreHydrator = ({ children }: { children: React.ReactNode }) => {
  const repository = useTaskRepository();
  const hydrate = useTaskStore((s) => s.hydrate);
  const isHydrated = useTaskStore((s) => s.isHydrated);

  useEffect(() => {
    if (!isHydrated) {
      void hydrate(repository);
    }
  }, [hydrate, isHydrated, repository]);

  return <>{children}</>;
};

export default function RootLayout() {
  return (
    <RepositoryProvider>
      <StoreHydrator>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </StoreHydrator>
    </RepositoryProvider>
  );
}
```

- [ ] **Step 3: Update tabs layout labels**

Replace `app/(tabs)/_layout.tsx` tab `title` values:

```tsx
<Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} /> }} />
<Tabs.Screen name="calendar" options={{ title: 'Calendar', tabBarIcon: ({ color }) => <TabBarIcon name="calendar" color={color} /> }} />
```

(Add `calendar.tsx` screen file; remove unused default tab screens from template if present, e.g. `two.tsx`.)

- [ ] **Step 4: Home placeholder screen**

Replace `app/(tabs)/index.tsx`:

```tsx
import { StyleSheet, Text, View } from 'react-native';
import { selectIsHydrated, selectTaskCount, useTaskStore } from '@/src/stores/taskStore';
import { formatTodayLabel } from '@/src/utils/formatToday';

export default function HomeScreen() {
  const taskCount = useTaskStore(selectTaskCount);
  const isHydrated = useTaskStore(selectIsHydrated);

  return (
    <View style={styles.container} accessibilityLabel="Home screen">
      <Text style={styles.heading}>Today</Text>
      <Text style={styles.subheading}>{formatTodayLabel()}</Text>
      <Text style={styles.meta}>
        {isHydrated ? `${taskCount} tasks loaded` : 'Loading…'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60 },
  heading: { fontSize: 28, fontWeight: '700' },
  subheading: { fontSize: 16, color: '#666', marginTop: 4 },
  meta: { fontSize: 14, marginTop: 16 },
});
```

- [ ] **Step 5: Calendar placeholder screen**

Create `app/(tabs)/calendar.tsx`:

```tsx
import { StyleSheet, Text, View } from 'react-native';
import { DEMO_CALENDAR_DATE } from '@/src/data/seedTasks';
import { selectIsHydrated, selectTasks, useTaskStore } from '@/src/stores/taskStore';

export default function CalendarScreen() {
  const tasks = useTaskStore(selectTasks);
  const isHydrated = useTaskStore(selectIsHydrated);

  const scheduledOnDemoDay = tasks.filter((t) =>
    t.scheduledStart?.startsWith(DEMO_CALENDAR_DATE)
  ).length;

  return (
    <View style={styles.container} accessibilityLabel="Calendar screen">
      <Text style={styles.heading}>Calendar</Text>
      <Text style={styles.meta}>
        {isHydrated
          ? `${scheduledOnDemoDay} blocks on ${DEMO_CALENDAR_DATE} (demo seed)`
          : 'Loading…'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60 },
  heading: { fontSize: 28, fontWeight: '700' },
  meta: { fontSize: 14, marginTop: 16 },
});
```

Add selector to `src/stores/taskStore.ts`:

```typescript
export const selectTasks = (state: TaskStoreState): Task[] => state.tasks;
```

(Already added in Task 5 — verify export exists.)

- [ ] **Step 6: Remove unused template tab screens**

```bash
rm -f app/(tabs)/two.tsx app/modal.tsx 2>/dev/null || true
```

Adjust `app/_layout.tsx` / `app/(tabs)/_layout.tsx` if template references removed files.

- [ ] **Step 7: Manual smoke test**

```bash
npx expo start --ios
```

Verify:
1. Home shows “Today” + device date + task count ≥ 4
2. Switch to Calendar → shows demo-day block count
3. Switch back to Home → count unchanged (HP-06 partial)

- [ ] **Step 8: Commit**

```bash
git add app/ src/utils/
git commit -m "feat: wire tabs with repository-backed placeholder screens"
```

---

### Task 7: Dev tooling (typecheck + lint)

**Files:**
- Modify: `package.json`
- Create: `.eslintrc.js` (optional minimal)

- [ ] **Step 1: Install ESLint for Expo**

```bash
npm install --save-dev eslint eslint-config-expo
```

Create `.eslintrc.js`:

```javascript
module.exports = {
  extends: 'expo',
  ignorePatterns: ['/dist/*', 'node_modules'],
};
```

Add script to `package.json`:

```json
"lint": "eslint app src --max-warnings 0"
```

- [ ] **Step 2: Run all checks**

```bash
npm run typecheck
npm run lint
npm test
```

Expected: all PASS

- [ ] **Step 3: Commit**

```bash
git add .eslintrc.js package.json package-lock.json
git commit -m "chore: add eslint and verify typecheck"
```

---

### Task 8: Update repo structure doc

**Files:**
- Modify: `STRUCTURE.md`

- [ ] **Step 1: Add app source tree to STRUCTURE.md**

Under the existing tree, add:

```text
├─ app/
│  ├─ _layout.tsx
│  └─ (tabs)/
│     ├─ _layout.tsx
│     ├─ index.tsx
│     └─ calendar.tsx
├─ src/
│  ├─ data/
│  ├─ hooks/
│  ├─ providers/
│  ├─ repositories/
│  ├─ stores/
│  ├─ types/
│  └─ utils/
├─ assets/
├─ package.json
├─ app.json
├─ tsconfig.json
├─ jest.config.js
└─ babel.config.js
```

- [ ] **Step 2: Commit**

```bash
git add STRUCTURE.md
git commit -m "docs: update STRUCTURE.md with app scaffold"
```

---

## Self-review

### 1. Spec coverage (Ticket 001)

| Requirement | Task |
|-------------|------|
| Expo init + TypeScript + Expo Router | Task 1 |
| Tab navigator Home ↔ Calendar | Task 6 |
| Folder layout `app/`, `src/repositories/`, `src/stores/`, `src/types/` | Tasks 2–6 |
| `TaskRepository` + `InMemoryTaskRepository` | Task 4 |
| Seed data + 26 Dec demo (OQ-2) | Task 3 |
| Dev tooling typecheck/lint | Task 7 |
| Tab switch preserves state (HP-06 partial) | Tasks 5–6 (singleton repo + hydrate once) |
| `npm run typecheck` passes | Task 7 |

**Gaps:** None for ticket scope. NativeWind deferred (YAGNI for placeholders). Maestro deferred to ticket 004.

### 2. Placeholder scan

No TBD/TODO steps. All code blocks are complete. Test commands include expected outcomes.

### 3. Type consistency

- `Task`, `TaskRepository`, `useTaskStore` selectors used consistently across tasks.
- `selectTasks` / `selectTaskCount` / `selectIsHydrated` defined once in Task 5, consumed in Task 6.
- `DEMO_CALENDAR_DATE` constant shared between seed and calendar screen.

---

## Execution handoff

**Plan complete and saved to `docs/superpowers/plans/2026-06-10-r0-expo-scaffold.md`. Two execution options:**

**1. Subagent-Driven (recommended)** — dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** — execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**
