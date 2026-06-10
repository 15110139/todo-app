import { createSeedTasks } from '@/src/data/seedTasks';
import {
  countTasksByFilter,
  filterTasks,
} from '@/src/utils/homeFilters';

describe('homeFilters', () => {
  const tasks = createSeedTasks();

  it('counts each category and others', () => {
    const counts = countTasksByFilter(tasks);
    expect(counts.health).toBe(2);
    expect(counts.work).toBe(1);
    expect(counts.mentalHealth).toBe(1);
    expect(counts.others).toBe(1);
  });

  it('filters by work category', () => {
    const filtered = filterTasks(tasks, 'work');
    expect(filtered).toHaveLength(1);
    expect(filtered[0].title).toBe('Team standup');
  });

  it('filters others as uncategorized only', () => {
    const filtered = filterTasks(tasks, 'others');
    expect(filtered).toHaveLength(1);
    expect(filtered[0].category).toBeUndefined();
  });

  it('returns all tasks when filter is null', () => {
    expect(filterTasks(tasks, null)).toHaveLength(tasks.length);
  });

  it('returns empty when filter has no matches', () => {
    const onlyWork = tasks.filter((t) => t.category === 'work');
    const filtered = filterTasks(onlyWork, 'health');
    expect(filtered).toHaveLength(0);
  });
});
