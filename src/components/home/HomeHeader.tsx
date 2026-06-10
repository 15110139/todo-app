import { StyleSheet, Text, View } from 'react-native';
import { formatTodayLabel } from '@/src/utils/formatToday';

export const HomeHeader = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading} accessibilityRole="header">
        Today
      </Text>
      <Text style={styles.subheading}>{formatTodayLabel()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
  },
  subheading: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
});
