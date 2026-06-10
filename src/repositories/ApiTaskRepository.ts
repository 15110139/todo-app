import type { ApiClient } from '@/src/api/client';
import { ApiClientError } from '@/src/api/types';
import type {
  CreateTaskInput,
  Subtask,
  Task,
  UpdateSubtaskInput,
  UpdateTaskInput,
} from '@/src/types/task';
import type { TaskRepository } from './TaskRepository';

export class ApiTaskRepository implements TaskRepository {
  constructor(private readonly client: ApiClient) {}

  async listTasks(): Promise<Task[]> {
    return this.client.get<Task[]>('/v1/tasks');
  }

  async getTask(id: string): Promise<Task | null> {
    try {
      return await this.client.get<Task>(`/v1/tasks/${id}`);
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async createTask(input: CreateTaskInput): Promise<Task> {
    return this.client.post<Task>('/v1/tasks', input);
  }

  async updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
    return this.client.patch<Task>(`/v1/tasks/${id}`, input);
  }

  async deleteTask(id: string): Promise<void> {
    await this.client.delete(`/v1/tasks/${id}`);
  }

  async updateSubtask(
    taskId: string,
    subtaskId: string,
    input: UpdateSubtaskInput
  ): Promise<Subtask> {
    return this.client.patch<Subtask>(
      `/v1/tasks/${taskId}/subtasks/${subtaskId}`,
      input
    );
  }
}
