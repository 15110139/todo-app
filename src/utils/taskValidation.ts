import type { Subtask } from '@/src/types/task';

export const trimTaskTitle = (title: string): string => title.trim();

export const isValidTaskTitle = (title: string): boolean =>
  trimTaskTitle(title).length > 0;

export const getTitleValidationError = (title: string): string | null => {
  if (!isValidTaskTitle(title)) {
    return 'Title is required';
  }
  return null;
};

export type SubtaskDraft = {
  id?: string;
  title: string;
  completed: boolean;
};

export const normalizeSubtasksForSave = (
  subtasks: SubtaskDraft[]
): Subtask[] => {
  return subtasks
    .map((subtask) => ({
      ...subtask,
      title: subtask.title.trim(),
    }))
    .filter((subtask) => subtask.title.length > 0)
    .map((subtask, index) => ({
      id: subtask.id ?? `sub-${Date.now()}-${index}`,
      title: subtask.title,
      completed: subtask.completed,
    }));
};
