import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  selectApiError,
  selectRetryAction,
  useUiStore,
} from '@/src/stores/uiStore';

export const ApiErrorBanner = () => {
  const apiError = useUiStore(selectApiError);
  const retryAction = useUiStore(selectRetryAction);
  const clearApiError = useUiStore((state) => state.clearApiError);

  if (!apiError) {
    return null;
  }

  const handleRetry = () => {
    if (retryAction) {
      void retryAction();
    }
  };

  return (
    <View style={styles.container} accessibilityRole="alert">
      <Text style={styles.message}>{apiError}</Text>
      <View style={styles.actions}>
        {retryAction ? (
          <Pressable
            onPress={handleRetry}
            accessibilityRole="button"
            accessibilityLabel="Retry request"
          >
            <Text style={styles.retry}>Retry</Text>
          </Pressable>
        ) : null}
        <Pressable
          onPress={clearApiError}
          accessibilityRole="button"
          accessibilityLabel="Dismiss error"
        >
          <Text style={styles.dismiss}>Dismiss</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FEECEC',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#F5B7B7',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  message: {
    color: '#8B1E1E',
    fontSize: 14,
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 6,
  },
  retry: {
    color: '#2F6BFF',
    fontWeight: '600',
    fontSize: 14,
  },
  dismiss: {
    color: '#666',
    fontSize: 14,
  },
});
