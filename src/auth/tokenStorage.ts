import * as SecureStore from 'expo-secure-store';
import { ACCESS_TOKEN_KEY } from '@/src/auth/constants';

let memoryToken: string | null = null;

export const getAccessToken = async (): Promise<string | null> => {
  if (memoryToken) {
    return memoryToken;
  }

  try {
    return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setAccessToken = async (token: string): Promise<void> => {
  const trimmed = token.trim();
  memoryToken = trimmed;
  await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, trimmed);
};

export const clearAccessToken = async (): Promise<void> => {
  memoryToken = null;
  try {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  } catch {
    // SecureStore may be unavailable on web tests
  }
};

export const __resetTokenStorageForTests = (): void => {
  memoryToken = null;
};
