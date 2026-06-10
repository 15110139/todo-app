import { createSeedTasks, DEMO_CALENDAR_DATE } from '@/src/data/seedTasks';
import {
  formatDateKey,
  getDateStripDays,
  getLocalDateKey,
  getTasksForDay,
  layoutBlocksForTimeline,
  MIN_BLOCK_HEIGHT,
  TIMELINE_TOTAL_MINUTES,
} from '@/src/utils/scheduleLayout';

describe('scheduleLayout', () => {
  const tasks = createSeedTasks();

  it('uses local date of scheduledStart for calendar day', () => {
    const scheduled = tasks.find((t) => t.title === 'Morning meditation');
    expect(scheduled?.scheduledStart).toBeDefined();
    expect(getLocalDateKey(scheduled!.scheduledStart!)).toBe(
      DEMO_CALENDAR_DATE
    );
  });

  it('returns scheduled tasks for demo day only', () => {
    const onDemoDay = getTasksForDay(tasks, DEMO_CALENDAR_DATE);
    expect(onDemoDay.length).toBe(3);
    onDemoDay.forEach((task) => {
      expect(task.scheduledStart).toBeDefined();
      expect(task.scheduledEnd).toBeDefined();
    });
  });

  it('excludes unscheduled tasks from day filter', () => {
    const onDemoDay = getTasksForDay(tasks, DEMO_CALENDAR_DATE);
    expect(onDemoDay.every((t) => t.title !== 'Buy groceries')).toBe(true);
  });

  it('returns empty for day with no blocks', () => {
    expect(getTasksForDay(tasks, '2099-01-01')).toHaveLength(0);
  });

  it('positions blocks within timeline height', () => {
    const onDemoDay = getTasksForDay(tasks, DEMO_CALENDAR_DATE);
    const timelineHeight = 720;
    const layouts = layoutBlocksForTimeline(onDemoDay, timelineHeight);

    expect(layouts.length).toBe(3);
    layouts.forEach((layout) => {
      expect(layout.top).toBeGreaterThanOrEqual(0);
      expect(layout.top + layout.height).toBeLessThanOrEqual(
        timelineHeight + MIN_BLOCK_HEIGHT
      );
      expect(layout.height).toBeGreaterThanOrEqual(MIN_BLOCK_HEIGHT);
    });
  });

  it('maps 6:00–7:00 block to top of timeline', () => {
    const meditation = tasks.find((t) => t.title === 'Morning meditation')!;
    const layouts = layoutBlocksForTimeline([meditation], 720);
    expect(layouts[0].top).toBe(0);
    expect(layouts[0].height).toBeGreaterThan(0);
  });

  it('getDateStripDays returns 7 days centered on selection', () => {
    const center = new Date('2024-12-26T12:00:00');
    const strip = getDateStripDays(center);
    expect(strip).toHaveLength(7);
    expect(formatDateKey(strip[3])).toBe('2024-12-26');
    expect(formatDateKey(strip[0])).toBe('2024-12-23');
    expect(formatDateKey(strip[6])).toBe('2024-12-29');
  });

  it('timeline spans 12 hours', () => {
    expect(TIMELINE_TOTAL_MINUTES).toBe(720);
  });
});
