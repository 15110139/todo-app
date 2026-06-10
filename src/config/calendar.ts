import type { Task } from '@/src/types/task';
import {
  formatDateKey,
  getTasksForDay,
  isScheduledTask,
} from '@/src/utils/scheduleLayout';

/** Pick initial calendar day: visual demo env, today if blocks exist, else first scheduled task. */
export const resolveInitialCalendarDate = (tasks: Task[]): Date => {
  const visualDemoDate = process.env.EXPO_PUBLIC_VISUAL_DEMO_DATE;
  if (visualDemoDate) {
    return new Date(`${visualDemoDate}T12:00:00`);
  }

  const today = new Date();
  const todayKey = formatDateKey(today);
  if (getTasksForDay(tasks, todayKey).length > 0) {
    return today;
  }

  const firstScheduled = tasks.find(isScheduledTask);
  if (firstScheduled?.scheduledStart) {
    return new Date(firstScheduled.scheduledStart);
  }

  return today;
};

export const shiftDateByWeeks = (date: Date, deltaWeeks: number): Date => {
  const next = new Date(date);
  next.setDate(next.getDate() + deltaWeeks * 7);
  return next;
};
