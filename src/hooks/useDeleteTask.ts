import { useCallback } from 'react';
import { getApiErrorMessage } from '@/src/api/types';
import { useOptimisticTasks } from '@/src/hooks/useOptimisticTasks';
import { useTaskStore } from '@/src/stores/taskStore';
import { useUiStore } from '@/src/stores/uiStore';

export const useDeleteTask = () => {
  const { refreshTasks, repository } = useOptimisticTasks();
  const setApiError = useUiStore((state) => state.setApiError);
  const clearApiError = useUiStore((state) => state.clearApiError);

  const deleteTask = useCallback(
    async (taskId: string) => {
      const { tasks, expandedTaskIds } = useTaskStore.getState();
      const nextTasks = tasks.filter((task) => task.id !== taskId);
      const nextExpanded = expandedTaskIds.filter((id) => id !== taskId);

      useTaskStore.setState({
        tasks: nextTasks,
        expandedTaskIds: nextExpanded,
      });

      try {
        await repository.deleteTask(taskId);
        await refreshTasks(repository);
        clearApiError();
      } catch (error) {
        useTaskStore.setState({ tasks, expandedTaskIds });
        setApiError(getApiErrorMessage(error));
        throw error;
      }
    },
    [clearApiError, refreshTasks, repository, setApiError]
  );

  return { deleteTask };
};
