import type { ApiClient } from '@/src/api/client';
import { ApiTaskRepository } from '@/src/repositories/ApiTaskRepository';
import type { Task } from '@/src/types/task';

const sampleTask: Task = {
  id: 'task-1',
  title: 'Sample',
  completed: false,
  subtasks: [],
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
};

describe('ApiTaskRepository', () => {
  const createClient = (): jest.Mocked<ApiClient> => ({
    get: jest.fn(),
    post: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  });

  it('listTasks calls GET /v1/tasks', async () => {
    const client = createClient();
    client.get.mockResolvedValue([sampleTask]);
    const repo = new ApiTaskRepository(client);

    const tasks = await repo.listTasks();

    expect(tasks).toEqual([sampleTask]);
    expect(client.get).toHaveBeenCalledWith('/v1/tasks');
  });

  it('createTask calls POST /v1/tasks', async () => {
    const client = createClient();
    client.post.mockResolvedValue(sampleTask);
    const repo = new ApiTaskRepository(client);

    const created = await repo.createTask({ title: 'Sample' });

    expect(created).toEqual(sampleTask);
    expect(client.post).toHaveBeenCalledWith('/v1/tasks', { title: 'Sample' });
  });

  it('deleteTask calls DELETE /v1/tasks/:id', async () => {
    const client = createClient();
    client.delete.mockResolvedValue(undefined);
    const repo = new ApiTaskRepository(client);

    await repo.deleteTask('task-1');

    expect(client.delete).toHaveBeenCalledWith('/v1/tasks/task-1');
  });

  it('updateSubtask calls PATCH subtask route', async () => {
    const client = createClient();
    client.patch.mockResolvedValue({
      id: 'sub-1',
      title: 'Step',
      completed: true,
    });
    const repo = new ApiTaskRepository(client);

    await repo.updateSubtask('task-1', 'sub-1', { completed: true });

    expect(client.patch).toHaveBeenCalledWith(
      '/v1/tasks/task-1/subtasks/sub-1',
      { completed: true }
    );
  });
});
