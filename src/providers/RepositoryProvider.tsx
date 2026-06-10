import React, { createContext, useMemo } from 'react';
import { InMemoryTaskRepository } from '@/src/repositories/InMemoryTaskRepository';
import type { TaskRepository } from '@/src/repositories/TaskRepository';

export const RepositoryContext = createContext<TaskRepository | null>(null);

type Props = {
  children: React.ReactNode;
  repository?: TaskRepository;
};

export const RepositoryProvider = ({ children, repository }: Props) => {
  const value = useMemo(
    () => repository ?? new InMemoryTaskRepository(),
    [repository]
  );

  return (
    <RepositoryContext.Provider value={value}>
      {children}
    </RepositoryContext.Provider>
  );
};
