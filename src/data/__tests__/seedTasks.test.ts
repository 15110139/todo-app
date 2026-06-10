import { createSeedTasks, DEMO_CALENDAR_DATE } from '../seedTasks';

describe('createSeedTasks', () => {
  it('returns at least 4 tasks', () => {
    const tasks = createSeedTasks();
    expect(tasks.length).toBeGreaterThanOrEqual(4);
  });

  it('includes tasks for each category plus uncategorized', () => {
    const tasks = createSeedTasks();
    const categories = new Set(tasks.map((t) => t.category ?? 'none'));
    expect(categories.has('health')).toBe(true);
    expect(categories.has('work')).toBe(true);
    expect(categories.has('mentalHealth')).toBe(true);
    expect(categories.has('none')).toBe(true);
  });

  it('includes a task scheduled on DEMO_CALENDAR_DATE', () => {
    const tasks = createSeedTasks();
    const scheduled = tasks.filter(
      (t) =>
        t.scheduledStart &&
        t.scheduledStart.startsWith(DEMO_CALENDAR_DATE)
    );
    expect(scheduled.length).toBeGreaterThanOrEqual(1);
    scheduled.forEach((t) => {
      expect(t.scheduledEnd).toBeDefined();
      expect(t.scheduledEnd! > t.scheduledStart!).toBe(true);
    });
  });
});
