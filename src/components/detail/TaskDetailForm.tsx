import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SubtaskFields } from '@/src/components/create/SubtaskFields';
import type { Task, TaskCategory } from '@/src/types/task';
import {
  getTitleValidationError,
  isValidTaskTitle,
  type SubtaskDraft,
  trimTaskTitle,
} from '@/src/utils/taskValidation';

const CATEGORY_LABELS: Record<TaskCategory, string> = {
  health: 'Health',
  work: 'Work',
  mentalHealth: 'Mental Health',
};

export type TaskDetailFormValues = {
  title: string;
  subtasks: SubtaskDraft[];
};

type TaskDetailFormProps = {
  task: Task;
  onSave: (values: TaskDetailFormValues) => void;
  onClose: () => void;
};

export const TaskDetailForm = ({ task, onSave, onClose }: TaskDetailFormProps) => {
  const [title, setTitle] = useState(task.title);
  const [subtasks, setSubtasks] = useState<SubtaskDraft[]>(
    task.subtasks.map((subtask) => ({
      id: subtask.id,
      title: subtask.title,
      completed: subtask.completed,
    }))
  );
  const [error, setError] = useState<string | null>(null);

  const canSave = useMemo(() => isValidTaskTitle(title), [title]);

  const handleSave = () => {
    const validationError = getTitleValidationError(title);
    if (validationError) {
      setError(validationError);
      return;
    }

    onSave({
      title: trimTaskTitle(title),
      subtasks,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={onClose}
          style={styles.headerButton}
          accessibilityRole="button"
          accessibilityLabel="Close without saving"
        >
          <Text style={styles.closeLabel}>Close</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Task detail</Text>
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
          accessibilityLabel="Task title"
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.readOnlyCategory}>
          <Text style={styles.label}>Category</Text>
          <Text style={styles.categoryValue}>
            {task.category ? CATEGORY_LABELS[task.category] : 'None'}
          </Text>
        </View>

        <SubtaskFields subtasks={subtasks} onChange={setSubtasks} />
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
  readOnlyCategory: {
    marginTop: 20,
  },
  categoryValue: {
    fontSize: 16,
    color: '#333',
    paddingVertical: 10,
  },
});
