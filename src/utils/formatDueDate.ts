export const formatDueDate = (dueDate: string): string => {
  const date = new Date(dueDate);
  if (Number.isNaN(date.getTime())) {
    return dueDate;
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};
