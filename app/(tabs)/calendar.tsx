import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { DateStrip } from '@/src/components/calendar/DateStrip';
import { Timeline } from '@/src/components/calendar/Timeline';
import {
  resolveInitialCalendarDate,
  shiftDateByWeeks,
} from '@/src/config/calendar';
import { selectIsHydrated, selectTasks, useTaskStore } from '@/src/stores/taskStore';
import { formatDateKey, getTasksForDay } from '@/src/utils/scheduleLayout';

export default function CalendarScreen() {
  const tasks = useTaskStore(selectTasks);
  const isHydrated = useTaskStore(selectIsHydrated);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const activeDate =
    selectedDate ??
    (isHydrated ? resolveInitialCalendarDate(tasks) : new Date());

  const selectedKey = formatDateKey(activeDate);
  const scheduledTasks = useMemo(
    () => getTasksForDay(tasks, selectedKey),
    [tasks, selectedKey]
  );

  const handleShiftWeek = (deltaWeeks: number) => {
    setSelectedDate(shiftDateByWeeks(activeDate, deltaWeeks));
  };

  if (!isHydrated) {
    return (
      <View style={styles.loading} accessibilityLabel="Calendar screen loading">
        <ActivityIndicator size="large" color="#2F6BFF" />
      </View>
    );
  }

  return (
    <View style={styles.container} accessibilityLabel="Calendar screen">
      <Text style={styles.heading} accessibilityRole="header">
        Calendar
      </Text>
      <DateStrip
        selectedDate={activeDate}
        onSelectDate={setSelectedDate}
        onShiftWeek={handleShiftWeek}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        <Timeline tasks={scheduledTasks} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingTop: 60,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
    paddingHorizontal: 20,
    marginBottom: 4,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
