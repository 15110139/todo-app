import type { Task, TaskCategory } from '../task';

const CATEGORIES: TaskCategory[] = ['health', 'work', 'mentalHealth'];

describe('Task types', () => {
  it('accepts valid category union', () => {
    expect(CATEGORIES).toHaveLength(3);
  });

  it('Task shape includes required fields', () => {
    const task: Task = {
      id: '1',
      title: 'Morning run',
      completed: false,
      subtasks: [],
      createdAt: '2024-12-26T08:00:00.000Z',
      updatedAt: '2024-12-26T08:00:00.000Z',
    };
    expect(task.title).toBe('Morning run');
  });
});
