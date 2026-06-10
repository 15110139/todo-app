import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  FILTER_OPTIONS,
  type FilterCounts,
  type HomeFilterKey,
} from '@/src/utils/homeFilters';

type CategoryFilterGridProps = {
  counts: FilterCounts;
  activeFilter: HomeFilterKey | null;
  onSelectFilter: (filter: HomeFilterKey) => void;
};

export const CategoryFilterGrid = ({
  counts,
  activeFilter,
  onSelectFilter,
}: CategoryFilterGridProps) => {
  return (
    <View style={styles.grid} accessibilityRole="tablist">
      {FILTER_OPTIONS.map((option) => {
        const isActive = activeFilter === option.key;

        return (
          <Pressable
            key={option.key}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => onSelectFilter(option.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={`${option.label}, ${counts[option.key]} tasks`}
          >
            <Text style={[styles.chipLabel, isActive && styles.chipLabelActive]}>
              {option.label}
            </Text>
            <Text style={[styles.chipCount, isActive && styles.chipCountActive]}>
              {counts[option.key]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  chip: {
    width: '47%',
    minHeight: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: '#F9F9F9',
    paddingHorizontal: 14,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  chipActive: {
    borderColor: '#2F6BFF',
    backgroundColor: '#EEF3FF',
  },
  chipLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  chipLabelActive: {
    color: '#1F4FD6',
  },
  chipCount: {
    fontSize: 13,
    color: '#777',
    marginTop: 2,
  },
  chipCountActive: {
    color: '#1F4FD6',
  },
});
