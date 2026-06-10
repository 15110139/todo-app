import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import type { BlockLayout } from '@/src/utils/scheduleLayout';
import { getBlockColor } from '@/src/utils/scheduleLayout';

type ScheduleBlockProps = {
  layout: BlockLayout;
};

export const ScheduleBlock = ({ layout }: ScheduleBlockProps) => {
  const router = useRouter();
  const { task, top, height } = layout;
  const color = getBlockColor(task);

  const handlePress = () => {
    router.push(`/task/${task.id}`);
  };

  return (
    <Pressable
      style={[
        styles.block,
        {
          top,
          height,
          backgroundColor: color,
        },
      ]}
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={`Open task ${task.title}`}
    >
      <Text style={styles.title} numberOfLines={2}>
        {task.title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  block: {
    position: 'absolute',
    left: 8,
    right: 8,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    justifyContent: 'center',
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFF',
  },
});
