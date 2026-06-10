import { useTaskStore } from '../taskStore';
import { InMemoryTaskRepository } from '@/src/repositories/InMemoryTaskRepository';

describe('taskStore', () => {
  beforeEach(() => {
    useTaskStore.setState({
      tasks: [],
      isHydrated: false,
      activeFilter: null,
      expandedTaskIds: [],
    });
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

  it('setActiveFilter toggles off when same chip tapped', () => {
    useTaskStore.getState().setActiveFilter('work');
    expect(useTaskStore.getState().activeFilter).toBe('work');
    useTaskStore.getState().setActiveFilter('work');
    expect(useTaskStore.getState().activeFilter).toBeNull();
  });

  it('toggleExpanded adds and removes task id', () => {
    useTaskStore.getState().toggleExpanded('task-1');
    expect(useTaskStore.getState().expandedTaskIds).toEqual(['task-1']);
    useTaskStore.getState().toggleExpanded('task-1');
    expect(useTaskStore.getState().expandedTaskIds).toEqual([]);
  });

  it('reset clears tasks and hydration state', async () => {
    const repo = new InMemoryTaskRepository();
    await useTaskStore.getState().hydrate(repo);
    useTaskStore.getState().setActiveFilter('work');
    useTaskStore.getState().toggleExpanded('task-1');

    useTaskStore.getState().reset();

    expect(useTaskStore.getState().tasks).toEqual([]);
    expect(useTaskStore.getState().isHydrated).toBe(false);
    expect(useTaskStore.getState().activeFilter).toBeNull();
    expect(useTaskStore.getState().expandedTaskIds).toEqual([]);
  });
});
