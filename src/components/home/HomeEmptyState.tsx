import { StyleSheet, Text, View } from 'react-native';

type HomeEmptyStateProps = {
  variant: 'no-tasks' | 'no-matches';
};

const COPY = {
  'no-tasks': {
    headline: 'No tasks yet',
    subtext: 'Tap + to add your first task',
  },
  'no-matches': {
    headline: 'No tasks in this category',
    subtext: 'Try another filter or add a task',
  },
} as const;

export const HomeEmptyState = ({ variant }: HomeEmptyStateProps) => {
  const { headline, subtext } = COPY[variant];

  return (
    <View style={styles.container} accessibilityRole="text">
      <Text style={styles.headline}>{headline}</Text>
      <Text style={styles.subtext}>{subtext}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    alignItems: 'center',
  },
  headline: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  subtext: {
    fontSize: 15,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
});
