import * as apiConfig from '@/src/config/api';

describe('api config', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shouldRequireAuth is false when using in-memory repository', () => {
    jest.spyOn(apiConfig, 'shouldUseInMemoryRepository').mockReturnValue(true);
    process.env.EXPO_PUBLIC_REQUIRE_AUTH = 'true';

    expect(apiConfig.shouldRequireAuth()).toBe(false);
  });

  it('shouldRequireAuth is false when flag is not enabled', () => {
    jest.spyOn(apiConfig, 'shouldUseInMemoryRepository').mockReturnValue(false);
    delete process.env.EXPO_PUBLIC_REQUIRE_AUTH;

    expect(apiConfig.shouldRequireAuth()).toBe(false);
  });
});
