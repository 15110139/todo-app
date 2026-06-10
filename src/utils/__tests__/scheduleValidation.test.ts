import {
  getScheduleValidationError,
  isScheduleDraftEmpty,
  toScheduleInput,
} from '@/src/utils/scheduleValidation';

describe('scheduleValidation', () => {
  it('treats empty draft as valid optional schedule', () => {
    expect(isScheduleDraftEmpty({ date: '', startTime: '', endTime: '' })).toBe(
      true
    );
    expect(
      getScheduleValidationError({ date: '', startTime: '', endTime: '' })
    ).toBeNull();
    expect(
      toScheduleInput({ date: '', startTime: '', endTime: '' })
    ).toBeNull();
  });

  it('requires all fields when schedule is partially filled', () => {
    expect(
      getScheduleValidationError({
        date: '2024-12-26',
        startTime: '09:00',
        endTime: '',
      })
    ).toBe('Date, start time, and end time are all required');
  });

  it('rejects end time before or equal to start time', () => {
    expect(
      getScheduleValidationError({
        date: '2024-12-26',
        startTime: '10:00',
        endTime: '09:00',
      })
    ).toBe('End time must be after start time');

    expect(
      getScheduleValidationError({
        date: '2024-12-26',
        startTime: '10:00',
        endTime: '10:00',
      })
    ).toBe('End time must be after start time');
  });

  it('builds ISO schedule input for valid draft', () => {
    const result = toScheduleInput({
      date: '2024-12-26',
      startTime: '09:00',
      endTime: '10:00',
    });

    expect(result).not.toBeNull();
    expect(result!.scheduledEnd > result!.scheduledStart).toBe(true);
  });
});
