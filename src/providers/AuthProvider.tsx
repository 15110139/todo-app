import { useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { shouldRequireAuth } from '@/src/config/api';
import { setUnauthorizedHandler } from '@/src/auth/unauthorized';
import {
  selectIsAuthenticated,
  selectIsAuthReady,
  useAuthStore,
} from '@/src/stores/authStore';
import { useTaskStore } from '@/src/stores/taskStore';
import { useUiStore } from '@/src/stores/uiStore';

type Props = {
  children: React.ReactNode;
};

export const AuthProvider = ({ children }: Props) => {
  const router = useRouter();
  const segments = useSegments();
  const initialize = useAuthStore((state) => state.initialize);
  const signOut = useAuthStore((state) => state.signOut);
  const isAuthReady = useAuthStore(selectIsAuthReady);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const resetTasks = useTaskStore((state) => state.reset);
  const setApiError = useUiStore((state) => state.setApiError);
  const requireAuth = shouldRequireAuth();

  useEffect(() => {
    void initialize();
  }, [initialize]);

  useEffect(() => {
    const handleUnauthorized = () => {
      void (async () => {
        await signOut();
        resetTasks();
        setApiError('Session expired. Please sign in again.');
        router.replace('/sign-in');
      })();
    };

    setUnauthorizedHandler(handleUnauthorized);
    return () => {
      setUnauthorizedHandler(null);
    };
  }, [resetTasks, router, setApiError, signOut]);

  useEffect(() => {
    if (!requireAuth || !isAuthReady) {
      return;
    }

    const inAuthScreen = segments[0] === 'sign-in';

    if (!isAuthenticated && !inAuthScreen) {
      router.replace('/sign-in');
      return;
    }

    if (isAuthenticated && inAuthScreen) {
      router.replace('/');
    }
  }, [isAuthenticated, isAuthReady, requireAuth, router, segments]);

  if (requireAuth && !isAuthReady) {
    return null;
  }

  return <>{children}</>;
};
