import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CalendarEmptyState } from '@/src/components/calendar/CalendarEmptyState';
import { ScheduleBlock } from '@/src/components/calendar/ScheduleBlock';
import type { Task } from '@/src/types/task';
import {
  formatHourLabel,
  layoutBlocksForTimeline,
  TIMELINE_END_HOUR,
  TIMELINE_START_HOUR,
} from '@/src/utils/scheduleLayout';

const TIMELINE_HEIGHT = 720;
const SLOT_COUNT = TIMELINE_END_HOUR - TIMELINE_START_HOUR;
const SLOT_HEIGHT = TIMELINE_HEIGHT / SLOT_COUNT;

type TimelineProps = {
  tasks: Task[];
};

export const Timeline = ({ tasks }: TimelineProps) => {
  const layouts = useMemo(
    () => layoutBlocksForTimeline(tasks, TIMELINE_HEIGHT),
    [tasks]
  );

  const hourSlots = useMemo(() => {
    const slots: number[] = [];
    for (let hour = TIMELINE_START_HOUR; hour < TIMELINE_END_HOUR; hour += 1) {
      slots.push(hour);
    }
    return slots;
  }, []);

  return (
    <View style={styles.container} accessibilityLabel="Day timeline">
      <View style={styles.timelineRow}>
        <View style={[styles.hoursColumn, { height: TIMELINE_HEIGHT }]}>
          {hourSlots.map((hour) => (
            <View key={hour} style={styles.hourRow}>
              <Text style={styles.hourLabel}>{formatHourLabel(hour)}</Text>
            </View>
          ))}
          <Text style={styles.endHourLabel}>
            {formatHourLabel(TIMELINE_END_HOUR)}
          </Text>
        </View>

        <View style={[styles.gridColumn, { height: TIMELINE_HEIGHT }]}>
          {hourSlots.map((hour) => (
            <View key={`slot-${hour}`} style={styles.hourSlot} />
          ))}

          <View style={styles.blocksLayer}>
            {layouts.map((layout) => (
              <ScheduleBlock key={layout.taskId} layout={layout} />
            ))}
          </View>

          {tasks.length === 0 ? <CalendarEmptyState /> : null}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingBottom: 24,
  },
  timelineRow: {
    flexDirection: 'row',
  },
  hoursColumn: {
    width: 56,
  },
  hourRow: {
    height: SLOT_HEIGHT,
    justifyContent: 'flex-start',
    paddingTop: 2,
  },
  hourLabel: {
    fontSize: 11,
    color: '#888',
  },
  endHourLabel: {
    fontSize: 11,
    color: '#888',
    marginTop: -8,
  },
  gridColumn: {
    flex: 1,
    position: 'relative',
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderLeftColor: '#E0E0E0',
  },
  hourSlot: {
    height: SLOT_HEIGHT,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ECECEC',
  },
  blocksLayer: {
    ...StyleSheet.absoluteFill,
  },
});
