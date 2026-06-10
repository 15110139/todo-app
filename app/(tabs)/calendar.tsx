import { StyleSheet, Text, View } from 'react-native';
import { DEMO_CALENDAR_DATE } from '@/src/data/seedTasks';
import { selectIsHydrated, selectTasks, useTaskStore } from '@/src/stores/taskStore';

export default function CalendarScreen() {
  const tasks = useTaskStore(selectTasks);
  const isHydrated = useTaskStore(selectIsHydrated);

  const scheduledOnDemoDay = tasks.filter((t) =>
    t.scheduledStart?.startsWith(DEMO_CALENDAR_DATE)
  ).length;

  return (
    <View style={styles.container} accessibilityLabel="Calendar screen">
      <Text style={styles.heading}>Calendar</Text>
      <Text style={styles.meta}>
        {isHydrated
          ? `${scheduledOnDemoDay} blocks on ${DEMO_CALENDAR_DATE} (demo seed)`
          : 'Loading…'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60 },
  heading: { fontSize: 28, fontWeight: '700' },
  meta: { fontSize: 14, marginTop: 16 },
});
