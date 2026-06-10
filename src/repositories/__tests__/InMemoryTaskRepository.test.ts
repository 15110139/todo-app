import { InMemoryTaskRepository } from '../InMemoryTaskRepository';
import { DEMO_CALENDAR_DATE } from '@/src/data/seedTasks';

describe('InMemoryTaskRepository', () => {
  it('listTasks returns seed tasks', async () => {
    const repo = new InMemoryTaskRepository();
    const tasks = await repo.listTasks();
    expect(tasks.length).toBeGreaterThanOrEqual(4);
  });

  it('getTask returns task by id', async () => {
    const repo = new InMemoryTaskRepository();
    const tasks = await repo.listTasks();
    const first = tasks[0];
    const found = await repo.getTask(first.id);
    expect(found?.id).toBe(first.id);
  });

  it('getTask returns null for unknown id', async () => {
    const repo = new InMemoryTaskRepository();
    const found = await repo.getTask('does-not-exist');
    expect(found).toBeNull();
  });

  it('createTask appends to in-memory list', async () => {
    const repo = new InMemoryTaskRepository();
    const before = (await repo.listTasks()).length;
    const created = await repo.createTask({ title: 'New task' });
    const after = await repo.listTasks();
    expect(after.length).toBe(before + 1);
    expect(created.title).toBe('New task');
  });

  it('listTasks returns same instance data after tab-switch simulation', async () => {
    const repo = new InMemoryTaskRepository();
    const first = await repo.listTasks();
    const second = await repo.listTasks();
    expect(first).toBe(second);
  });

  it('createTask rejects blank title', async () => {
    const repo = new InMemoryTaskRepository();
    await expect(repo.createTask({ title: '   ' })).rejects.toThrow(
      'Title is required'
    );
  });

  it('createTask drops empty subtask titles', async () => {
    const repo = new InMemoryTaskRepository();
    const created = await repo.createTask({
      title: 'With subtasks',
      subtasks: [{ title: 'Real' }, { title: '   ' }],
    });
    expect(created.subtasks).toHaveLength(1);
    expect(created.subtasks[0].title).toBe('Real');
  });

  it('createTask persists schedule fields', async () => {
    const repo = new InMemoryTaskRepository([]);
    const created = await repo.createTask({
      title: 'Scheduled task',
      scheduledStart: '2024-12-26T09:00:00.000Z',
      scheduledEnd: '2024-12-26T10:00:00.000Z',
    });

    expect(created.scheduledStart).toBe('2024-12-26T09:00:00.000Z');
    expect(created.scheduledEnd).toBe('2024-12-26T10:00:00.000Z');
  });

  it('deleteTask removes task from list', async () => {
    const repo = new InMemoryTaskRepository([]);
    const created = await repo.createTask({ title: 'Temporary' });

    await repo.deleteTask(created.id);

    expect(await repo.getTask(created.id)).toBeNull();
  });

  it('scheduled tasks include demo calendar date', async () => {
    const repo = new InMemoryTaskRepository();
    const tasks = await repo.listTasks();
    const onDemoDay = tasks.some(
      (t) => t.scheduledStart?.startsWith(DEMO_CALENDAR_DATE)
    );
    expect(onDemoDay).toBe(true);
  });
});
