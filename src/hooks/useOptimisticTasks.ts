import { useCallback } from 'react';
import { getApiErrorMessage } from '@/src/api/types';
import { useTaskRepository } from '@/src/hooks/useTaskRepository';
import { useTaskStore } from '@/src/stores/taskStore';
import { useUiStore } from '@/src/stores/uiStore';
import type { Task } from '@/src/types/task';

export const useOptimisticTasks = () => {
  const repository = useTaskRepository();
  const refreshTasks = useTaskStore((state) => state.refreshTasks);
  const setApiError = useUiStore((state) => state.setApiError);
  const clearApiError = useUiStore((state) => state.clearApiError);

  const runOptimistic = useCallback(
    async (
      nextTasks: Task[],
      mutation: () => Promise<void>
    ): Promise<void> => {
      const previousTasks = useTaskStore.getState().tasks;
      useTaskStore.setState({ tasks: nextTasks });

      try {
        await mutation();
        await refreshTasks(repository);
        clearApiError();
      } catch (error) {
        useTaskStore.setState({ tasks: previousTasks });
        setApiError(getApiErrorMessage(error));
        throw error;
      }
    },
    [clearApiError, refreshTasks, repository, setApiError]
  );

  return { runOptimistic, refreshTasks, repository };
};
