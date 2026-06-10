import * as SecureStore from 'expo-secure-store';
import { ACCESS_TOKEN_KEY } from '@/src/auth/constants';
import {
  __resetTokenStorageForTests,
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from '@/src/auth/tokenStorage';

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

const mockSecureStore = SecureStore as jest.Mocked<typeof SecureStore>;

describe('tokenStorage', () => {
  beforeEach(() => {
    __resetTokenStorageForTests();
    jest.clearAllMocks();
  });

  it('stores and reads token from memory after setAccessToken', async () => {
    await setAccessToken('  my-token  ');

    expect(mockSecureStore.setItemAsync).toHaveBeenCalledWith(
      ACCESS_TOKEN_KEY,
      'my-token'
    );
    expect(await getAccessToken()).toBe('my-token');
  });

  it('reads token from SecureStore when memory is empty', async () => {
    mockSecureStore.getItemAsync.mockResolvedValue('stored-token');

    expect(await getAccessToken()).toBe('stored-token');
  });

  it('clearAccessToken removes memory and SecureStore entry', async () => {
    await setAccessToken('token');
    mockSecureStore.getItemAsync.mockResolvedValue(null);
    await clearAccessToken();

    expect(mockSecureStore.deleteItemAsync).toHaveBeenCalled();
    expect(await getAccessToken()).toBeNull();
  });
});
