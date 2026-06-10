export const getApiBaseUrl = (): string | null => {
  const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();
  return baseUrl && baseUrl.length > 0 ? baseUrl.replace(/\/$/, '') : null;
};

export const getApiKey = (): string | undefined => {
  const key = process.env.EXPO_PUBLIC_API_KEY?.trim();
  return key && key.length > 0 ? key : undefined;
};

export const shouldUseInMemoryRepository = (): boolean => {
  if (process.env.EXPO_PUBLIC_USE_IN_MEMORY === 'true') {
    return true;
  }
  return getApiBaseUrl() === null;
};

export const shouldRequireAuth = (): boolean => {
  if (shouldUseInMemoryRepository()) {
    return false;
  }
  return process.env.EXPO_PUBLIC_REQUIRE_AUTH === 'true';
};

export const getDevBearerToken = (): string | undefined => {
  const token = process.env.EXPO_PUBLIC_DEV_BEARER_TOKEN?.trim();
  return token && token.length > 0 ? token : undefined;
};

export const getOpenApiPin = (): string | undefined =>
  process.env.EXPO_PUBLIC_OPENAPI_PIN?.trim() || undefined;
