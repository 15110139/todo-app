import { create } from 'zustand';
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from '@/src/auth/tokenStorage';

type AuthStoreState = {
  isReady: boolean;
  isAuthenticated: boolean;
  initialize: () => Promise<void>;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthStoreState>((set) => ({
  isReady: false,
  isAuthenticated: false,
  initialize: async () => {
    const token = await getAccessToken();
    set({
      isReady: true,
      isAuthenticated: Boolean(token),
    });
  },
  signIn: async (token: string) => {
    await setAccessToken(token);
    set({ isAuthenticated: true, isReady: true });
  },
  signOut: async () => {
    await clearAccessToken();
    set({ isAuthenticated: false, isReady: true });
  },
}));

export const selectIsAuthReady = (state: AuthStoreState): boolean =>
  state.isReady;
export const selectIsAuthenticated = (state: AuthStoreState): boolean =>
  state.isAuthenticated;
