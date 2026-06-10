import { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { CategoryFilterGrid } from '@/src/components/home/CategoryFilterGrid';
import { HomeEmptyState } from '@/src/components/home/HomeEmptyState';
import { HomeHeader } from '@/src/components/home/HomeHeader';
import { HomeFab } from '@/src/components/home/HomeFab';
import { TaskList } from '@/src/components/home/TaskList';
import { useDeleteTask } from '@/src/hooks/useDeleteTask';
import { useHomeTaskActions } from '@/src/hooks/useHomeTaskActions';
import {
  selectActiveFilter,
  selectExpandedTaskIds,
  selectIsHydrated,
  selectTasks,
  useTaskStore,
} from '@/src/stores/taskStore';
import {
  countTasksByFilter,
  filterTasks,
} from '@/src/utils/homeFilters';

export default function HomeScreen() {
  const tasks = useTaskStore(selectTasks);
  const isHydrated = useTaskStore(selectIsHydrated);
  const activeFilter = useTaskStore(selectActiveFilter);
  const expandedTaskIds = useTaskStore(selectExpandedTaskIds);
  const setActiveFilter = useTaskStore((state) => state.setActiveFilter);
  const toggleExpanded = useTaskStore((state) => state.toggleExpanded);
  const { toggleTaskComplete, toggleSubtaskComplete } = useHomeTaskActions();
  const { deleteTask } = useDeleteTask();

  const filterCounts = useMemo(() => countTasksByFilter(tasks), [tasks]);
  const filteredTasks = useMemo(
    () => filterTasks(tasks, activeFilter),
    [tasks, activeFilter]
  );

  const emptyVariant =
    tasks.length === 0
      ? 'no-tasks'
      : filteredTasks.length === 0
        ? 'no-matches'
        : null;

  const handleToggleComplete = (taskId: string) => {
    void toggleTaskComplete(taskId);
  };

  const handleToggleSubtaskComplete = (
    taskId: string,
    subtaskId: string
  ) => {
    void toggleSubtaskComplete(taskId, subtaskId);
  };

  const handleDelete = (taskId: string) => {
    void deleteTask(taskId);
  };

  if (!isHydrated) {
    return (
      <View style={styles.loading} accessibilityLabel="Home screen loading">
        <ActivityIndicator size="large" color="#2F6BFF" />
      </View>
    );
  }

  return (
    <View style={styles.container} accessibilityLabel="Home screen">
      <HomeHeader />
      <CategoryFilterGrid
        counts={filterCounts}
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
      />
      {emptyVariant ? (
        <HomeEmptyState variant={emptyVariant} />
      ) : (
        <TaskList
          tasks={filteredTasks}
          expandedTaskIds={expandedTaskIds}
          onToggleComplete={handleToggleComplete}
          onToggleExpanded={toggleExpanded}
          onToggleSubtaskComplete={handleToggleSubtaskComplete}
          onDelete={handleDelete}
        />
      )}
      <HomeFab />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
  },
});
