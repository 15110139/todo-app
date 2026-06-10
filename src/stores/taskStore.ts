import { create } from 'zustand';
import type { Task } from '@/src/types/task';
import type { TaskRepository } from '@/src/repositories/TaskRepository';
import type { HomeFilterKey } from '@/src/utils/homeFilters';

type TaskStoreState = {
  tasks: Task[];
  isHydrated: boolean;
  activeFilter: HomeFilterKey | null;
  expandedTaskIds: string[];
  hydrate: (repository: TaskRepository) => Promise<void>;
  refreshTasks: (repository: TaskRepository) => Promise<void>;
  setActiveFilter: (filter: HomeFilterKey) => void;
  toggleExpanded: (taskId: string) => void;
  reset: () => void;
};

export const useTaskStore = create<TaskStoreState>((set, get) => ({
  tasks: [],
  isHydrated: false,
  activeFilter: null,
  expandedTaskIds: [],
  hydrate: async (repository) => {
    if (get().isHydrated) {
      return;
    }
    const tasks = await repository.listTasks();
    set({ tasks, isHydrated: true });
  },
  refreshTasks: async (repository) => {
    const tasks = await repository.listTasks();
    set({ tasks });
  },
  setActiveFilter: (filter) => {
    const current = get().activeFilter;
    set({ activeFilter: current === filter ? null : filter });
  },
  toggleExpanded: (taskId) => {
    const expanded = get().expandedTaskIds;
    const isExpanded = expanded.includes(taskId);
    set({
      expandedTaskIds: isExpanded
        ? expanded.filter((id) => id !== taskId)
        : [...expanded, taskId],
    });
  },
  reset: () => {
    set({
      tasks: [],
      isHydrated: false,
      activeFilter: null,
      expandedTaskIds: [],
    });
  },
}));

export const selectTasks = (state: TaskStoreState): Task[] => state.tasks;
export const selectTaskCount = (state: TaskStoreState): number =>
  state.tasks.length;
export const selectIsHydrated = (state: TaskStoreState): boolean =>
  state.isHydrated;
export const selectActiveFilter = (
  state: TaskStoreState
): HomeFilterKey | null => state.activeFilter;
export const selectExpandedTaskIds = (state: TaskStoreState): string[] =>
  state.expandedTaskIds;
