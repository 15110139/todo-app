import { useTaskStore } from '../taskStore';
import { InMemoryTaskRepository } from '@/src/repositories/InMemoryTaskRepository';

describe('taskStore', () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [], isHydrated: false });
  });

  it('hydrate loads tasks from repository', async () => {
    const repo = new InMemoryTaskRepository();
    await useTaskStore.getState().hydrate(repo);
    const tasks = useTaskStore.getState().tasks;
    expect(tasks.length).toBeGreaterThanOrEqual(4);
    expect(useTaskStore.getState().isHydrated).toBe(true);
  });

  it('second hydrate call is no-op when already hydrated', async () => {
    const repo = new InMemoryTaskRepository();
    await useTaskStore.getState().hydrate(repo);
    const first = useTaskStore.getState().tasks;
    await useTaskStore.getState().hydrate(repo);
    expect(useTaskStore.getState().tasks).toBe(first);
  });
});
