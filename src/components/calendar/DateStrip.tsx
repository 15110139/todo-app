import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  formatDateKey,
  getDateStripDays,
} from '@/src/utils/scheduleLayout';

type DateStripProps = {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  onShiftWeek: (deltaWeeks: number) => void;
};

const formatWeekday = (date: Date): string =>
  date.toLocaleDateString('en-US', { weekday: 'short' });

const formatDayNumber = (date: Date): string => String(date.getDate());

export const DateStrip = ({
  selectedDate,
  onSelectDate,
  onShiftWeek,
}: DateStripProps) => {
  const days = getDateStripDays(selectedDate);
  const selectedKey = formatDateKey(selectedDate);

  return (
    <View style={styles.wrapper}>
      <Pressable
        style={styles.shiftButton}
        onPress={() => onShiftWeek(-1)}
        accessibilityRole="button"
        accessibilityLabel="Previous week"
      >
        <Text style={styles.shiftLabel}>‹</Text>
      </Pressable>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
        style={styles.scroll}
        accessibilityRole="tablist"
      >
      {days.map((day) => {
        const key = formatDateKey(day);
        const isSelected = key === selectedKey;

        return (
          <Pressable
            key={key}
            style={[styles.cell, isSelected && styles.cellSelected]}
            onPress={() => onSelectDate(day)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`${formatWeekday(day)} ${formatDayNumber(day)}`}
          >
            <Text style={[styles.weekday, isSelected && styles.textSelected]}>
              {formatWeekday(day)}
            </Text>
            <Text style={[styles.day, isSelected && styles.textSelected]}>
              {formatDayNumber(day)}
            </Text>
          </Pressable>
        );
      })}
      </ScrollView>
      <Pressable
        style={styles.shiftButton}
        onPress={() => onShiftWeek(1)}
        accessibilityRole="button"
        accessibilityLabel="Next week"
      >
        <Text style={styles.shiftLabel}>›</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingVertical: 12,
    gap: 8,
  },
  shiftButton: {
    width: 36,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shiftLabel: {
    fontSize: 28,
    color: '#2F6BFF',
    fontWeight: '300',
  },
  cell: {
    width: 52,
    minHeight: 64,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4F4F4',
  },
  cellSelected: {
    backgroundColor: '#2F6BFF',
  },
  weekday: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  day: {
    fontSize: 18,
    color: '#111',
    fontWeight: '700',
    marginTop: 4,
  },
  textSelected: {
    color: '#FFF',
  },
});
