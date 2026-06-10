import type {
  CreateTaskInput,
  Subtask,
  Task,
  UpdateSubtaskInput,
  UpdateTaskInput,
} from '@/src/types/task';

export interface TaskRepository {
  listTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task | null>;
  createTask(input: CreateTaskInput): Promise<Task>;
  updateTask(id: string, input: UpdateTaskInput): Promise<Task>;
  deleteTask(id: string): Promise<void>;
  updateSubtask(
    taskId: string,
    subtaskId: string,
    input: UpdateSubtaskInput
  ): Promise<Subtask>;
}
