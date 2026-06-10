import { SymbolView } from 'expo-symbols';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

export const HomeFab = () => {
  const router = useRouter();

  return (
    <Pressable
      style={styles.fab}
      onPress={() => router.push('/create')}
      accessibilityRole="button"
      accessibilityLabel="Add task"
    >
      <SymbolView name="plus" tintColor="#FFF" size={24} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2F6BFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
});
