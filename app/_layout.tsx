import 'react-native-gesture-handler';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import 'react-native-reanimated';

import { useColorScheme } from '@/components/useColorScheme';
import { ApiErrorBanner } from '@/src/components/common/ApiErrorBanner';
import { shouldRequireAuth } from '@/src/config/api';
import { AuthProvider } from '@/src/providers/AuthProvider';
import { RepositoryProvider } from '@/src/providers/RepositoryProvider';
import { useTaskRepository } from '@/src/hooks/useTaskRepository';
import { ApiClientError, getApiErrorMessage } from '@/src/api/types';
import {
  selectIsAuthenticated,
  selectIsAuthReady,
  useAuthStore,
} from '@/src/stores/authStore';
import { useTaskStore } from '@/src/stores/taskStore';
import { useUiStore } from '@/src/stores/uiStore';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

const StoreHydrator = ({ children }: { children: React.ReactNode }) => {
  const repository = useTaskRepository();
  const hydrate = useTaskStore((s) => s.hydrate);
  const isHydrated = useTaskStore((s) => s.isHydrated);
  const setApiError = useUiStore((s) => s.setApiError);
  const clearApiError = useUiStore((s) => s.clearApiError);
  const isAuthReady = useAuthStore(selectIsAuthReady);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const requireAuth = shouldRequireAuth();
  const canLoadTasks =
    !requireAuth || (isAuthReady && isAuthenticated);

  const attemptHydrate = useCallback(async () => {
    await hydrate(repository);
    clearApiError();
  }, [clearApiError, hydrate, repository]);

  const loadTasks = useCallback(async () => {
    try {
      await attemptHydrate();
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 401) {
        return;
      }

      setApiError(getApiErrorMessage(error), () => {
        void attemptHydrate().catch((retryError) => {
          setApiError(getApiErrorMessage(retryError), () => {
            void attemptHydrate();
          });
        });
      });
    }
  }, [attemptHydrate, setApiError]);

  useEffect(() => {
    if (!isHydrated && canLoadTasks) {
      void loadTasks();
    }
  }, [canLoadTasks, isHydrated, loadTasks]);

  return (
    <View style={styles.root}>
      <ApiErrorBanner />
      {children}
    </View>
  );
};

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <RepositoryProvider>
      <AuthProvider>
        <StoreHydrator>
          <RootLayoutNav />
        </StoreHydrator>
      </AuthProvider>
    </RepositoryProvider>
  );
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="sign-in" options={{ headerShown: false }} />
        <Stack.Screen
          name="create"
          options={{ presentation: 'modal', headerShown: false }}
        />
        <Stack.Screen name="task/[id]" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
