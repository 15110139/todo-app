import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { CategoryPills } from '@/src/components/create/CategoryPills';
import { ScheduleFields } from '@/src/components/create/ScheduleFields';
import { SubtaskFields } from '@/src/components/create/SubtaskFields';
import type { TaskCategory } from '@/src/types/task';
import {
  getScheduleValidationError,
  isScheduleDraftEmpty,
  toScheduleInput,
  type ScheduleDraft,
} from '@/src/utils/scheduleValidation';
import {
  getTitleValidationError,
  isValidTaskTitle,
  type SubtaskDraft,
  trimTaskTitle,
} from '@/src/utils/taskValidation';

export type CreateTaskFormValues = {
  title: string;
  category?: TaskCategory;
  subtasks: SubtaskDraft[];
  scheduledStart?: string;
  scheduledEnd?: string;
};

const EMPTY_SCHEDULE: ScheduleDraft = {
  date: '',
  startTime: '',
  endTime: '',
};

type CreateTaskFormProps = {
  onSave: (values: CreateTaskFormValues) => void | Promise<void>;
  onClose: () => void;
  serverError?: string | null;
};

export const CreateTaskForm = ({
  onSave,
  onClose,
  serverError = null,
}: CreateTaskFormProps) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TaskCategory | undefined>();
  const [subtasks, setSubtasks] = useState<SubtaskDraft[]>([]);
  const [schedule, setSchedule] = useState<ScheduleDraft>(EMPTY_SCHEDULE);
  const [error, setError] = useState<string | null>(null);
  const [scheduleError, setScheduleError] = useState<string | null>(null);

  const canShowSubtasks = trimTaskTitle(title).length > 0;
  const canSave = useMemo(() => isValidTaskTitle(title), [title]);

  const handleSave = () => {
    const validationError = getTitleValidationError(title);
    if (validationError) {
      setError(validationError);
      return;
    }

    const nextScheduleError = getScheduleValidationError(schedule);
    if (nextScheduleError) {
      setScheduleError(nextScheduleError);
      return;
    }

    const scheduleInput = toScheduleInput(schedule);

    void onSave({
      title: trimTaskTitle(title),
      category,
      subtasks,
      scheduledStart: scheduleInput?.scheduledStart,
      scheduledEnd: scheduleInput?.scheduledEnd,
    });
  };

  const handleScheduleChange = (nextSchedule: ScheduleDraft) => {
    setSchedule(nextSchedule);
    if (scheduleError && isScheduleDraftEmpty(nextSchedule)) {
      setScheduleError(null);
      return;
    }
    if (scheduleError) {
      setScheduleError(getScheduleValidationError(nextSchedule));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={onClose}
          style={styles.headerButton}
          accessibilityRole="button"
          accessibilityLabel="Close create task"
        >
          <Text style={styles.closeLabel}>Close</Text>
        </Pressable>
        <Text style={styles.headerTitle}>New task</Text>
        <Pressable
          onPress={handleSave}
          style={styles.headerButton}
          disabled={!canSave}
          accessibilityRole="button"
          accessibilityLabel="Save task"
          accessibilityState={{ disabled: !canSave }}
        >
          <Text style={[styles.saveLabel, !canSave && styles.saveDisabled]}>
            Save
          </Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.titleInput}
          value={title}
          onChangeText={(value) => {
            setTitle(value);
            if (error) {
              setError(null);
            }
          }}
          placeholder="What do you need to do?"
          accessibilityLabel="Task title"
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {serverError ? <Text style={styles.error}>{serverError}</Text> : null}

        <CategoryPills selected={category} onSelect={setCategory} />

        {canShowSubtasks ? (
          <SubtaskFields subtasks={subtasks} onChange={setSubtasks} />
        ) : null}

        {canShowSubtasks ? (
          <ScheduleFields
            schedule={schedule}
            onChange={handleScheduleChange}
            error={scheduleError}
          />
        ) : null}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5E5',
  },
  headerButton: {
    minWidth: 64,
    minHeight: 44,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111',
  },
  closeLabel: {
    fontSize: 16,
    color: '#666',
  },
  saveLabel: {
    fontSize: 16,
    color: '#2F6BFF',
    fontWeight: '600',
    textAlign: 'right',
  },
  saveDisabled: {
    color: '#A8C4FF',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginBottom: 8,
  },
  titleInput: {
    borderWidth: 1,
    borderColor: '#D8D8D8',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 17,
    backgroundColor: '#FFF',
  },
  error: {
    marginTop: 8,
    fontSize: 14,
    color: '#C0392B',
  },
});
