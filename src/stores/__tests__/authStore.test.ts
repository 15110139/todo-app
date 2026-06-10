import * as SecureStore from 'expo-secure-store';
import { useAuthStore } from '@/src/stores/authStore';
import { __resetTokenStorageForTests } from '@/src/auth/tokenStorage';

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

const mockSecureStore = SecureStore as jest.Mocked<typeof SecureStore>;

describe('authStore', () => {
  beforeEach(() => {
    __resetTokenStorageForTests();
    jest.clearAllMocks();
    useAuthStore.setState({
      isReady: false,
      isAuthenticated: false,
    });
  });

  it('initialize marks unauthenticated when no token stored', async () => {
    mockSecureStore.getItemAsync.mockResolvedValue(null);

    await useAuthStore.getState().initialize();

    expect(useAuthStore.getState().isReady).toBe(true);
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
  });

  it('initialize marks authenticated when token exists', async () => {
    mockSecureStore.getItemAsync.mockResolvedValue('existing-token');

    await useAuthStore.getState().initialize();

    expect(useAuthStore.getState().isAuthenticated).toBe(true);
  });

  it('signIn persists token and updates state', async () => {
    await useAuthStore.getState().signIn('new-token');

    expect(mockSecureStore.setItemAsync).toHaveBeenCalled();
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
  });

  it('signOut clears token and updates state', async () => {
    await useAuthStore.getState().signIn('new-token');
    await useAuthStore.getState().signOut();

    expect(mockSecureStore.deleteItemAsync).toHaveBeenCalled();
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
  });
});
