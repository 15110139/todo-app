import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { TaskCategory } from '@/src/types/task';

const OPTIONS: { key: TaskCategory; label: string }[] = [
  { key: 'health', label: 'Health' },
  { key: 'work', label: 'Work' },
  { key: 'mentalHealth', label: 'Mental Health' },
];

type CategoryPillsProps = {
  selected?: TaskCategory;
  onSelect: (category: TaskCategory | undefined) => void;
};

export const CategoryPills = ({ selected, onSelect }: CategoryPillsProps) => {
  const handlePress = (category: TaskCategory) => {
    onSelect(selected === category ? undefined : category);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Category (optional)</Text>
      <View style={styles.row}>
        {OPTIONS.map((option) => {
          const isActive = selected === option.key;

          return (
            <Pressable
              key={option.key}
              style={[styles.pill, isActive && styles.pillActive]}
              onPress={() => handlePress(option.key)}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={`${option.label} category`}
            >
              <Text style={[styles.pillText, isActive && styles.pillTextActive]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#F8F8F8',
  },
  pillActive: {
    borderColor: '#2F6BFF',
    backgroundColor: '#EEF3FF',
  },
  pillText: {
    fontSize: 14,
    color: '#333',
  },
  pillTextActive: {
    color: '#1F4FD6',
    fontWeight: '600',
  },
});
