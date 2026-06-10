import type { Task } from '@/src/types/task';

/** Fixed date for calendar visual regression / API seed (OQ-2). */
export const DEMO_CALENDAR_DATE = '2024-12-26';

const iso = (date: string, time: string): string =>
  new Date(`${date}T${time}:00`).toISOString();

export const createSeedTasks = (): Task[] => {
  const base = DEMO_CALENDAR_DATE;
  const now = new Date().toISOString();

  return [
    {
      id: 'seed-health-1',
      title: 'Morning meditation',
      completed: false,
      category: 'health',
      subtasks: [
        { id: 'seed-health-1-s1', title: '5 min breathing', completed: false },
      ],
      scheduledStart: iso(base, '06:00'),
      scheduledEnd: iso(base, '06:30'),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-work-1',
      title: 'Team standup',
      completed: false,
      category: 'work',
      subtasks: [],
      scheduledStart: iso(base, '09:00'),
      scheduledEnd: iso(base, '09:30'),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-mental-1',
      title: 'Journal',
      completed: true,
      category: 'mentalHealth',
      subtasks: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-other-1',
      title: 'Buy groceries',
      completed: false,
      dueDate: base,
      subtasks: [
        { id: 'seed-other-1-s1', title: 'Milk', completed: false },
        { id: 'seed-other-1-s2', title: 'Eggs', completed: false },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-health-2',
      title: 'Evening walk',
      completed: false,
      category: 'health',
      subtasks: [],
      scheduledStart: iso(base, '17:00'),
      scheduledEnd: iso(base, '17:45'),
      createdAt: now,
      updatedAt: now,
    },
  ];
};
