import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { ScheduleDraft } from '@/src/utils/scheduleValidation';

type ScheduleFieldsProps = {
  schedule: ScheduleDraft;
  onChange: (schedule: ScheduleDraft) => void;
  error?: string | null;
};

export const ScheduleFields = ({
  schedule,
  onChange,
  error = null,
}: ScheduleFieldsProps) => {
  const handleChange = (field: keyof ScheduleDraft, value: string) => {
    onChange({ ...schedule, [field]: value });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Schedule</Text>
      <Text style={styles.hint}>
        Optional. Adds this task to the Calendar timeline.
      </Text>

      <Text style={styles.label}>Date</Text>
      <TextInput
        style={styles.input}
        value={schedule.date}
        onChangeText={(value) => handleChange('date', value)}
        placeholder="YYYY-MM-DD"
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel="Schedule date"
      />

      <View style={styles.timeRow}>
        <View style={styles.timeField}>
          <Text style={styles.label}>Start</Text>
          <TextInput
            style={styles.input}
            value={schedule.startTime}
            onChangeText={(value) => handleChange('startTime', value)}
            placeholder="09:00"
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Schedule start time"
          />
        </View>
        <View style={styles.timeField}>
          <Text style={styles.label}>End</Text>
          <TextInput
            style={styles.input}
            value={schedule.endTime}
            onChangeText={(value) => handleChange('endTime', value)}
            placeholder="10:00"
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Schedule end time"
          />
        </View>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },
  heading: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  hint: {
    marginTop: 4,
    fontSize: 13,
    color: '#666',
  },
  label: {
    marginTop: 16,
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D8D8D8',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#FFF',
  },
  timeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  timeField: {
    flex: 1,
  },
  error: {
    marginTop: 8,
    fontSize: 14,
    color: '#C0392B',
  },
});
