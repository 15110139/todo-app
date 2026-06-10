import { StyleSheet, Text, View } from 'react-native';
import { selectIsHydrated, selectTaskCount, useTaskStore } from '@/src/stores/taskStore';
import { formatTodayLabel } from '@/src/utils/formatToday';

export default function HomeScreen() {
  const taskCount = useTaskStore(selectTaskCount);
  const isHydrated = useTaskStore(selectIsHydrated);

  return (
    <View style={styles.container} accessibilityLabel="Home screen">
      <Text style={styles.heading}>Today</Text>
      <Text style={styles.subheading}>{formatTodayLabel()}</Text>
      <Text style={styles.meta}>
        {isHydrated ? `${taskCount} tasks loaded` : 'Loading…'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60 },
  heading: { fontSize: 28, fontWeight: '700' },
  subheading: { fontSize: 16, color: '#666', marginTop: 4 },
  meta: { fontSize: 14, marginTop: 16 },
});
