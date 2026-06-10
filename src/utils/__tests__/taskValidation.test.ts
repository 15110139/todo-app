import {
  getTitleValidationError,
  isValidTaskTitle,
  normalizeSubtasksForSave,
  trimTaskTitle,
} from '@/src/utils/taskValidation';

describe('taskValidation', () => {
  it('trims whitespace from title', () => {
    expect(trimTaskTitle('  Run  ')).toBe('Run');
  });

  it('rejects empty title', () => {
    expect(isValidTaskTitle('')).toBe(false);
    expect(isValidTaskTitle('   ')).toBe(false);
    expect(getTitleValidationError('   ')).toBe('Title is required');
  });

  it('accepts non-empty title after trim', () => {
    expect(isValidTaskTitle('  Buy milk ')).toBe(true);
    expect(getTitleValidationError('Buy milk')).toBeNull();
  });

  it('drops whitespace-only subtasks on save', () => {
    const result = normalizeSubtasksForSave([
      { title: '  Step 1  ', completed: false },
      { title: '   ', completed: false },
      { title: 'Step 2', completed: true },
    ]);

    expect(result).toHaveLength(2);
    expect(result[0].title).toBe('Step 1');
    expect(result[1].title).toBe('Step 2');
    expect(result[1].completed).toBe(true);
  });
});
