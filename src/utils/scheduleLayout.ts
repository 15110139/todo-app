import type { Task, TaskCategory } from '@/src/types/task';

export const TIMELINE_START_HOUR = 6;
export const TIMELINE_END_HOUR = 18;
export const TIMELINE_TOTAL_MINUTES =
  (TIMELINE_END_HOUR - TIMELINE_START_HOUR) * 60;
export const MIN_BLOCK_HEIGHT = 44;

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  health: '#3CB371',
  work: '#2F6BFF',
  mentalHealth: '#9B59B6',
};

export const DEFAULT_BLOCK_COLOR = '#8E8E93';

export const formatDateKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getLocalDateKey = (isoDatetime: string): string =>
  formatDateKey(new Date(isoDatetime));

export const isScheduledTask = (task: Task): boolean =>
  Boolean(task.scheduledStart && task.scheduledEnd);

export const getTasksForDay = (tasks: Task[], dateKey: string): Task[] =>
  tasks.filter(
    (task) =>
      isScheduledTask(task) &&
      getLocalDateKey(task.scheduledStart!) === dateKey
  );

export const getDateStripDays = (centerDate: Date): Date[] => {
  const days: Date[] = [];
  for (let offset = -3; offset <= 3; offset += 1) {
    const day = new Date(centerDate);
    day.setHours(12, 0, 0, 0);
    day.setDate(day.getDate() + offset);
    days.push(day);
  }
  return days;
};

export const getMinutesFromMidnight = (date: Date): number =>
  date.getHours() * 60 + date.getMinutes();

export type BlockLayout = {
  taskId: string;
  top: number;
  height: number;
  task: Task;
};

export const layoutBlocksForTimeline = (
  tasks: Task[],
  timelineHeight: number
): BlockLayout[] => {
  const windowStart = TIMELINE_START_HOUR * 60;
  const windowEnd = TIMELINE_END_HOUR * 60;
  const pixelsPerMinute = timelineHeight / TIMELINE_TOTAL_MINUTES;

  return tasks.map((task) => {
    const start = new Date(task.scheduledStart!);
    const end = new Date(task.scheduledEnd!);

    let startMinutes = getMinutesFromMidnight(start);
    let endMinutes = getMinutesFromMidnight(end);

    startMinutes = Math.max(startMinutes, windowStart);
    endMinutes = Math.min(endMinutes, windowEnd);

    if (endMinutes <= startMinutes) {
      endMinutes = startMinutes + 15;
    }

    const top = (startMinutes - windowStart) * pixelsPerMinute;
    const height = Math.max(
      (endMinutes - startMinutes) * pixelsPerMinute,
      MIN_BLOCK_HEIGHT
    );

    return {
      taskId: task.id,
      top,
      height,
      task,
    };
  });
};

export const getBlockColor = (task: Task): string => {
  if (!task.category) {
    return DEFAULT_BLOCK_COLOR;
  }
  return CATEGORY_COLORS[task.category];
};

export const getTimelineHours = (): number[] => {
  const hours: number[] = [];
  for (let hour = TIMELINE_START_HOUR; hour <= TIMELINE_END_HOUR; hour += 1) {
    hours.push(hour);
  }
  return hours;
};

export const formatHourLabel = (hour: number): string => {
  if (hour === 12) {
    return '12 PM';
  }
  if (hour < 12) {
    return `${hour} AM`;
  }
  return `${hour - 12} PM`;
};
