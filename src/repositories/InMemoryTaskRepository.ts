import { createSeedTasks } from '@/src/data/seedTasks';
import type {
  CreateTaskInput,
  Subtask,
  Task,
  UpdateSubtaskInput,
  UpdateTaskInput,
} from '@/src/types/task';
import type { TaskRepository } from './TaskRepository';

const newId = (): string =>
  `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[];

  constructor(seed = createSeedTasks()) {
    this.tasks = seed;
  }

  async listTasks(): Promise<Task[]> {
    return this.tasks;
  }

  async getTask(id: string): Promise<Task | null> {
    return this.tasks.find((t) => t.id === id) ?? null;
  }

  async createTask(input: CreateTaskInput): Promise<Task> {
    const title = input.title.trim();
    if (!title) {
      throw new Error('Title is required');
    }

    const now = new Date().toISOString();
    const task: Task = {
      id: newId(),
      title,
      completed: false,
      category: input.category,
      dueDate: input.dueDate,
      subtasks: (input.subtasks ?? [])
        .map((s) => ({ title: s.title.trim() }))
        .filter((s) => s.title.length > 0)
        .map((s, i) => ({
          id: `${newId()}-sub-${i}`,
          title: s.title,
          completed: false,
        })),
      scheduledStart: input.scheduledStart,
      scheduledEnd: input.scheduledEnd,
      createdAt: now,
      updatedAt: now,
    };
    this.tasks = [...this.tasks, task];
    return task;
  }

  async updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error(`Task not found: ${id}`);
    }
    const current = this.tasks[index];
    if (input.title !== undefined && !input.title.trim()) {
      throw new Error('Title is required');
    }

    const updated: Task = {
      ...current,
      ...input,
      title: input.title !== undefined ? input.title.trim() : current.title,
      category:
        input.category === null
          ? undefined
          : input.category ?? current.category,
      dueDate:
        input.dueDate === null ? undefined : input.dueDate ?? current.dueDate,
      scheduledStart:
        input.scheduledStart === null
          ? undefined
          : input.scheduledStart ?? current.scheduledStart,
      scheduledEnd:
        input.scheduledEnd === null
          ? undefined
          : input.scheduledEnd ?? current.scheduledEnd,
      updatedAt: new Date().toISOString(),
    };
    this.tasks = this.tasks.map((t) => (t.id === id ? updated : t));
    return updated;
  }

  async deleteTask(id: string): Promise<void> {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  async updateSubtask(
    taskId: string,
    subtaskId: string,
    input: UpdateSubtaskInput
  ): Promise<Subtask> {
    const task = await this.getTask(taskId);
    if (!task) {
      throw new Error(`Task not found: ${taskId}`);
    }
    const subtask = task.subtasks.find((s) => s.id === subtaskId);
    if (!subtask) {
      throw new Error(`Subtask not found: ${subtaskId}`);
    }
    const updatedSubtask: Subtask = { ...subtask, ...input };
    await this.updateTask(taskId, {
      subtasks: task.subtasks.map((s) =>
        s.id === subtaskId ? updatedSubtask : s
      ),
    });
    return updatedSubtask;
  }
}
