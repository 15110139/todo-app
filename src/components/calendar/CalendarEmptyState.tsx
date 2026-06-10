import { StyleSheet, Text, View } from 'react-native';

export const CalendarEmptyState = () => {
  return (
    <View style={styles.container} pointerEvents="none">
      <Text style={styles.headline}>Nothing scheduled</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  headline: {
    fontSize: 17,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
  },
});
