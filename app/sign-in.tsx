import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { getDevBearerToken } from '@/src/config/api';
import { useAuthStore } from '@/src/stores/authStore';

export default function SignInScreen() {
  const router = useRouter();
  const signIn = useAuthStore((state) => state.signIn);
  const [token, setToken] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const devToken = getDevBearerToken();

  const handleSignIn = async (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) {
      setError('Bearer token is required');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await signIn(trimmed);
      router.replace('/');
    } catch {
      setError('Unable to save token. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = () => {
    void handleSignIn(token);
  };

  const handleUseDevToken = () => {
    if (devToken) {
      void handleSignIn(devToken);
    }
  };

  return (
    <View style={styles.container} accessibilityLabel="Sign in screen">
      <Text style={styles.title} accessibilityRole="header">
        Sign in
      </Text>
      <Text style={styles.subtitle}>
        Paste your Bearer token to access your tasks.
      </Text>

      <Text style={styles.label}>Bearer token</Text>
      <TextInput
        style={styles.input}
        value={token}
        onChangeText={setToken}
        placeholder="eyJhbGciOi..."
        autoCapitalize="none"
        autoCorrect={false}
        secureTextEntry
        accessibilityLabel="Bearer token"
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable
        style={[styles.button, isSubmitting && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={isSubmitting}
        accessibilityRole="button"
        accessibilityLabel="Sign in"
      >
        {isSubmitting ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.buttonLabel}>Sign in</Text>
        )}
      </Pressable>

      {devToken ? (
        <Pressable
          style={styles.devButton}
          onPress={handleUseDevToken}
          accessibilityRole="button"
          accessibilityLabel="Use development token"
        >
          <Text style={styles.devButtonLabel}>Use dev token</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingHorizontal: 24,
    paddingTop: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: '#666',
  },
  label: {
    marginTop: 28,
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
  },
  input: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#D8D8D8',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    backgroundColor: '#FFF',
  },
  error: {
    marginTop: 8,
    color: '#C0392B',
    fontSize: 14,
  },
  button: {
    marginTop: 24,
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: '#2F6BFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonLabel: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  devButton: {
    marginTop: 16,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  devButtonLabel: {
    color: '#2F6BFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
