import type { Task, TaskCategory } from '@/src/types/task';

export type HomeFilterKey = TaskCategory | 'others';

export type FilterCounts = Record<HomeFilterKey, number>;

export const FILTER_OPTIONS: { key: HomeFilterKey; label: string }[] = [
  { key: 'health', label: 'Health' },
  { key: 'work', label: 'Work' },
  { key: 'mentalHealth', label: 'Mental Health' },
  { key: 'others', label: 'Others' },
];

export const countTasksByFilter = (tasks: Task[]): FilterCounts => {
  const counts: FilterCounts = {
    health: 0,
    work: 0,
    mentalHealth: 0,
    others: 0,
  };

  for (const task of tasks) {
    if (!task.category) {
      counts.others += 1;
    } else {
      counts[task.category] += 1;
    }
  }

  return counts;
};

export const filterTasks = (
  tasks: Task[],
  activeFilter: HomeFilterKey | null
): Task[] => {
  if (!activeFilter) {
    return tasks;
  }

  if (activeFilter === 'others') {
    return tasks.filter((task) => !task.category);
  }

  return tasks.filter((task) => task.category === activeFilter);
};
