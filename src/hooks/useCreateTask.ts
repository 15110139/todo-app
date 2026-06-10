import { useCallback } from 'react';
import { ApiClientError, getApiErrorMessage } from '@/src/api/types';
import { useOptimisticTasks } from '@/src/hooks/useOptimisticTasks';
import type { CreateTaskFormValues } from '@/src/components/create/CreateTaskForm';
import { useUiStore } from '@/src/stores/uiStore';
import { normalizeSubtasksForSave } from '@/src/utils/taskValidation';

export const useCreateTask = () => {
  const { repository, refreshTasks } = useOptimisticTasks();
  const setApiError = useUiStore((state) => state.setApiError);
  const clearApiError = useUiStore((state) => state.clearApiError);

  const createTask = useCallback(
    async (values: CreateTaskFormValues) => {
      const subtasks = normalizeSubtasksForSave(values.subtasks);

      try {
        await repository.createTask({
          title: values.title,
          category: values.category,
          subtasks: subtasks.map((subtask) => ({ title: subtask.title })),
          scheduledStart: values.scheduledStart,
          scheduledEnd: values.scheduledEnd,
        });
        await refreshTasks(repository);
        clearApiError();
      } catch (error) {
        if (!(error instanceof ApiClientError && error.status === 400)) {
          setApiError(getApiErrorMessage(error));
        }
        throw error;
      }
    },
    [clearApiError, refreshTasks, repository, setApiError]
  );

  return { createTask };
};
