import { createApiClient } from '@/src/api/client';
import { getAccessToken } from '@/src/auth/tokenStorage';
import { notifyUnauthorized } from '@/src/auth/unauthorized';
import { shouldUseInMemoryRepository } from '@/src/config/api';
import { ApiTaskRepository } from '@/src/repositories/ApiTaskRepository';
import { InMemoryTaskRepository } from '@/src/repositories/InMemoryTaskRepository';
import type { TaskRepository } from '@/src/repositories/TaskRepository';

export const createTaskRepository = (): TaskRepository => {
  if (shouldUseInMemoryRepository()) {
    return new InMemoryTaskRepository();
  }

  return new ApiTaskRepository(
    createApiClient({
      getAccessToken,
      onUnauthorized: notifyUnauthorized,
    })
  );
};
