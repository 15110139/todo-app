import { formatDueDate } from '@/src/utils/formatDueDate';

describe('formatDueDate', () => {
  it('formats ISO date as short month and day', () => {
    expect(formatDueDate('2024-12-26')).toMatch(/Dec/);
    expect(formatDueDate('2024-12-26')).toMatch(/26/);
  });

  it('returns original string when date is invalid', () => {
    expect(formatDueDate('not-a-date')).toBe('not-a-date');
  });
});
