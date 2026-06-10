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
