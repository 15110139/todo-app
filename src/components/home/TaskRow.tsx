import { SymbolView } from 'expo-symbols';
import { useRouter } from 'expo-router';
import { useRef } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import type { Task } from '@/src/types/task';
import { formatDueDate } from '@/src/utils/formatDueDate';

type TaskRowProps = {
  task: Task;
  isExpanded: boolean;
  onToggleComplete: (taskId: string) => void;
  onToggleExpanded: (taskId: string) => void;
  onToggleSubtaskComplete: (taskId: string, subtaskId: string) => void;
  onDelete: (taskId: string) => void;
};

const CATEGORY_LABELS = {
  health: 'Health',
  work: 'Work',
  mentalHealth: 'Mental Health',
} as const;

export const TaskRow = ({
  task,
  isExpanded,
  onToggleComplete,
  onToggleExpanded,
  onToggleSubtaskComplete,
  onDelete,
}: TaskRowProps) => {
  const router = useRouter();
  const swipeableRef = useRef<Swipeable>(null);
  const hasSubtasks = task.subtasks.length > 0;

  const handleOpenDetail = () => {
    router.push(`/task/${task.id}`);
  };

  const handleConfirmDelete = () => {
    swipeableRef.current?.close();
    Alert.alert(
      'Delete task?',
      `Remove "${task.title}" permanently?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(task.id),
        },
      ]
    );
  };

  const renderRightActions = () => (
    <Pressable
      style={styles.deleteAction}
      onPress={handleConfirmDelete}
      accessibilityRole="button"
      accessibilityLabel={`Delete ${task.title}`}
    >
      <Text style={styles.deleteLabel}>Delete</Text>
    </Pressable>
  );

  return (
    <Swipeable
      ref={swipeableRef}
      renderRightActions={renderRightActions}
      overshootRight={false}
      friction={2}
    >
      <View
        style={[styles.container, task.completed && styles.containerCompleted]}
      >
        <View style={styles.row}>
          <Pressable
            style={styles.checkbox}
            onPress={() => onToggleComplete(task.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: task.completed }}
            accessibilityLabel={`Mark ${task.title} as ${task.completed ? 'incomplete' : 'complete'}`}
          >
            <View
              style={[
                styles.checkboxBox,
                task.completed && styles.checkboxChecked,
              ]}
            />
          </Pressable>

          <Pressable
            style={styles.titleArea}
            onPress={handleOpenDetail}
            accessibilityRole="button"
            accessibilityLabel={`Open task ${task.title}`}
          >
            <Text
              style={[styles.title, task.completed && styles.titleCompleted]}
              numberOfLines={2}
            >
              {task.title}
            </Text>
            <View style={styles.metaRow}>
              {task.category ? (
                <Text style={styles.categoryTag}>
                  {CATEGORY_LABELS[task.category]}
                </Text>
              ) : null}
              {task.dueDate ? (
                <Text
                  style={[
                    styles.dueDate,
                    task.completed && styles.dueDateCompleted,
                  ]}
                >
                  Due {formatDueDate(task.dueDate)}
                </Text>
              ) : null}
            </View>
          </Pressable>

          {hasSubtasks ? (
            <Pressable
              style={styles.expandButton}
              onPress={() => onToggleExpanded(task.id)}
              accessibilityRole="button"
              accessibilityLabel={
                isExpanded ? 'Collapse subtasks' : 'Expand subtasks'
              }
            >
              <SymbolView
                name={isExpanded ? 'chevron.up' : 'chevron.down'}
                tintColor="#666"
                size={18}
              />
            </Pressable>
          ) : (
            <View style={styles.expandPlaceholder} />
          )}
        </View>

        {hasSubtasks && isExpanded ? (
          <View style={styles.subtasks}>
            {task.subtasks.map((subtask) => (
              <View key={subtask.id} style={styles.subtaskRow}>
                <Pressable
                  style={styles.subtaskCheckbox}
                  onPress={() => onToggleSubtaskComplete(task.id, subtask.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: subtask.completed }}
                  accessibilityLabel={`Mark subtask ${subtask.title} as ${
                    subtask.completed ? 'incomplete' : 'complete'
                  }`}
                >
                  <View
                    style={[
                      styles.checkboxBox,
                      styles.subtaskCheckboxBox,
                      subtask.completed && styles.checkboxChecked,
                    ]}
                  />
                </Pressable>
                <Text
                  style={[
                    styles.subtaskTitle,
                    subtask.completed && styles.titleCompleted,
                  ]}
                >
                  {subtask.title}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>
    </Swipeable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E8E8E8',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  containerCompleted: {
    opacity: 0.85,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteAction: {
    width: 88,
    backgroundColor: '#E74C3C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteLabel: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '600',
  },
  checkbox: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#BDBDBD',
    backgroundColor: '#FFF',
  },
  checkboxChecked: {
    borderColor: '#2F6BFF',
    backgroundColor: '#2F6BFF',
  },
  titleArea: {
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
    paddingRight: 8,
  },
  title: {
    fontSize: 16,
    color: '#111',
    fontWeight: '500',
  },
  titleCompleted: {
    color: '#888',
    textDecorationLine: 'line-through',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  categoryTag: {
    fontSize: 12,
    color: '#666',
  },
  dueDate: {
    fontSize: 12,
    color: '#2F6BFF',
    fontWeight: '500',
  },
  dueDateCompleted: {
    color: '#999',
  },
  expandButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expandPlaceholder: {
    width: 44,
  },
  subtasks: {
    marginTop: 8,
    marginLeft: 44,
    gap: 8,
  },
  subtaskRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subtaskCheckbox: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtaskCheckboxBox: {
    width: 18,
    height: 18,
    borderRadius: 4,
  },
  subtaskTitle: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
});
