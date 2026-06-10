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
export const selectTaskCount = (state: TaskStoreState): number =>
  state.tasks.length;
export const selectIsHydrated = (state: TaskStoreState): boolean =>
  state.isHydrated;
