import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  TaskDetailForm,
  type TaskDetailFormValues,
} from '@/src/components/detail/TaskDetailForm';
import { useUpdateTask } from '@/src/hooks/useUpdateTask';
import { selectIsHydrated, selectTasks, useTaskStore } from '@/src/stores/taskStore';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const tasks = useTaskStore(selectTasks);
  const isHydrated = useTaskStore(selectIsHydrated);
  const { updateTask } = useUpdateTask();

  const task = tasks.find((item) => item.id === id);

  useEffect(() => {
    if (isHydrated && !task) {
      router.back();
    }
  }, [isHydrated, task, router]);

  if (!isHydrated) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2F6BFF" />
      </View>
    );
  }

  if (!task) {
    return null;
  }

  const handleClose = () => {
    router.back();
  };

  const handleSave = (values: TaskDetailFormValues) => {
    void updateTask(task.id, values).then(() => {
      router.back();
    });
  };

  return (
    <TaskDetailForm task={task} onSave={handleSave} onClose={handleClose} />
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
  },
});
