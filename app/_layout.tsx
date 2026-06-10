import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/components/useColorScheme';
import { RepositoryProvider } from '@/src/providers/RepositoryProvider';
import { useTaskRepository } from '@/src/hooks/useTaskRepository';
import { useTaskStore } from '@/src/stores/taskStore';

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

  useEffect(() => {
    if (!isHydrated) {
      void hydrate(repository);
    }
  }, [hydrate, isHydrated, repository]);

  return <>{children}</>;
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
      <StoreHydrator>
        <RootLayoutNav />
      </StoreHydrator>
    </RepositoryProvider>
  );
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
