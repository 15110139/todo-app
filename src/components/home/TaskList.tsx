import { FlatList, StyleSheet } from 'react-native';
import type { Task } from '@/src/types/task';
import { TaskRow } from '@/src/components/home/TaskRow';

type TaskListProps = {
  tasks: Task[];
  expandedTaskIds: string[];
  onToggleComplete: (taskId: string) => void;
  onToggleExpanded: (taskId: string) => void;
  onToggleSubtaskComplete: (taskId: string, subtaskId: string) => void;
  onDelete: (taskId: string) => void;
};

export const TaskList = ({
  tasks,
  expandedTaskIds,
  onToggleComplete,
  onToggleExpanded,
  onToggleSubtaskComplete,
  onDelete,
}: TaskListProps) => {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskRow
          task={item}
          isExpanded={expandedTaskIds.includes(item.id)}
          onToggleComplete={onToggleComplete}
          onToggleExpanded={onToggleExpanded}
          onToggleSubtaskComplete={onToggleSubtaskComplete}
          onDelete={onDelete}
        />
      )}
      style={styles.list}
      contentContainerStyle={styles.content}
      accessibilityLabel="Task list"
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  content: {
    paddingBottom: 24,
  },
});
