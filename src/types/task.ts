export type TaskCategory = 'health' | 'work' | 'mentalHealth';

export type Subtask = {
  id: string;
  title: string;
  completed: boolean;
};

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  category?: TaskCategory;
  dueDate?: string;
  subtasks: Subtask[];
  scheduledStart?: string;
  scheduledEnd?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateTaskInput = {
  title: string;
  category?: TaskCategory;
  subtasks?: Array<{ title: string }>;
  scheduledStart?: string;
  scheduledEnd?: string;
  dueDate?: string;
};

export type UpdateTaskInput = Partial<{
  title: string;
  completed: boolean;
  category: TaskCategory | null;
  subtasks: Subtask[];
  scheduledStart: string | null;
  scheduledEnd: string | null;
  dueDate: string | null;
}>;

export type UpdateSubtaskInput = Partial<{
  title: string;
  completed: boolean;
}>;
