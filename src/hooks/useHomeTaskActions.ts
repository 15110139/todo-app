import { useCallback } from 'react';
import { useOptimisticTasks } from '@/src/hooks/useOptimisticTasks';
import { useTaskStore } from '@/src/stores/taskStore';

export const useHomeTaskActions = () => {
  const { runOptimistic, repository } = useOptimisticTasks();

  const toggleTaskComplete = useCallback(
    async (taskId: string) => {
      const tasks = useTaskStore.getState().tasks;
      const task = tasks.find((item) => item.id === taskId);
      if (!task) {
        return;
      }

      const nextTasks = tasks.map((item) =>
        item.id === taskId
          ? { ...item, completed: !item.completed }
          : item
      );

      await runOptimistic(nextTasks, async () => {
        await repository.updateTask(taskId, { completed: !task.completed });
      });
    },
    [repository, runOptimistic]
  );

  const toggleSubtaskComplete = useCallback(
    async (taskId: string, subtaskId: string) => {
      const tasks = useTaskStore.getState().tasks;
      const task = tasks.find((item) => item.id === taskId);
      const subtask = task?.subtasks.find((item) => item.id === subtaskId);
      if (!task || !subtask) {
        return;
      }

      const nextTasks = tasks.map((item) => {
        if (item.id !== taskId) {
          return item;
        }

        return {
          ...item,
          subtasks: item.subtasks.map((child) =>
            child.id === subtaskId
              ? { ...child, completed: !child.completed }
              : child
          ),
        };
      });

      await runOptimistic(nextTasks, async () => {
        await repository.updateSubtask(taskId, subtaskId, {
          completed: !subtask.completed,
        });
      });
    },
    [repository, runOptimistic]
  );

  return { toggleTaskComplete, toggleSubtaskComplete };
};
