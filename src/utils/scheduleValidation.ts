export type ScheduleDraft = {
  date: string;
  startTime: string;
  endTime: string;
};

export const isScheduleDraftEmpty = (schedule: ScheduleDraft): boolean =>
  !schedule.date.trim() && !schedule.startTime.trim() && !schedule.endTime.trim();

export const buildScheduleIso = (date: string, time: string): string =>
  new Date(`${date}T${time}:00`).toISOString();

export const getScheduleValidationError = (
  schedule: ScheduleDraft
): string | null => {
  if (isScheduleDraftEmpty(schedule)) {
    return null;
  }

  const date = schedule.date.trim();
  const startTime = schedule.startTime.trim();
  const endTime = schedule.endTime.trim();

  if (!date || !startTime || !endTime) {
    return 'Date, start time, and end time are all required';
  }

  const start = new Date(`${date}T${startTime}:00`);
  const end = new Date(`${date}T${endTime}:00`);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 'Invalid date or time';
  }

  if (end <= start) {
    return 'End time must be after start time';
  }

  return null;
};

export const toScheduleInput = (
  schedule: ScheduleDraft
): { scheduledStart: string; scheduledEnd: string } | null => {
  if (isScheduleDraftEmpty(schedule)) {
    return null;
  }

  const error = getScheduleValidationError(schedule);
  if (error) {
    return null;
  }

  return {
    scheduledStart: buildScheduleIso(schedule.date.trim(), schedule.startTime.trim()),
    scheduledEnd: buildScheduleIso(schedule.date.trim(), schedule.endTime.trim()),
  };
};
