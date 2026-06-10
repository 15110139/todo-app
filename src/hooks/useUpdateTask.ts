import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { ApiClientError, getApiErrorMessage } from '@/src/api/types';
import { useUiStore } from '@/src/stores/uiStore';
import { useOptimisticTasks } from '@/src/hooks/useOptimisticTasks';
import type { TaskDetailFormValues } from '@/src/components/detail/TaskDetailForm';
import { normalizeSubtasksForSave } from '@/src/utils/taskValidation';

export const useUpdateTask = () => {
  const router = useRouter();
  const { repository, refreshTasks } = useOptimisticTasks();
  const setApiError = useUiStore((state) => state.setApiError);
  const clearApiError = useUiStore((state) => state.clearApiError);

  const updateTask = useCallback(
    async (taskId: string, values: TaskDetailFormValues) => {
      const subtasks = normalizeSubtasksForSave(values.subtasks);

      try {
        await repository.updateTask(taskId, {
          title: values.title,
          subtasks,
        });
        await refreshTasks(repository);
        clearApiError();
      } catch (error) {
        if (error instanceof ApiClientError && error.status === 404) {
          router.back();
          return;
        }
        setApiError(getApiErrorMessage(error));
        throw error;
      }
    },
    [clearApiError, refreshTasks, repository, router, setApiError]
  );

  return { updateTask };
};
