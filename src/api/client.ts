import { getApiBaseUrl, getApiKey } from '@/src/config/api';
import { ApiClientError, type ApiErrorBody } from '@/src/api/types';

export type ApiClient = {
  get: <T>(path: string) => Promise<T>;
  post: <T>(path: string, body: unknown) => Promise<T>;
  patch: <T>(path: string, body: unknown) => Promise<T>;
  delete: (path: string) => Promise<void>;
};

export type ApiClientOptions = {
  baseUrl?: string | null;
  getAccessToken?: () => Promise<string | null>;
  onUnauthorized?: () => void;
};

const parseError = async (response: Response): Promise<ApiClientError> => {
  let body: Partial<ApiErrorBody> = {};
  try {
    body = (await response.json()) as ApiErrorBody;
  } catch {
    body = {};
  }

  const code = body.error?.code ?? `HTTP_${response.status}`;
  const message =
    body.error?.message ?? `Request failed with status ${response.status}`;
  const details = body.error?.details ?? [];

  return new ApiClientError(response.status, code, message, details);
};

export const createApiClient = (options: ApiClientOptions = {}): ApiClient => {
  const baseUrl = options.baseUrl ?? getApiBaseUrl();
  if (!baseUrl) {
    throw new Error('EXPO_PUBLIC_API_BASE_URL is not configured');
  }

  const request = async <T>(
    path: string,
    init: RequestInit = {}
  ): Promise<T> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(init.headers as Record<string, string>),
    };

    const apiKey = getApiKey();
    if (apiKey) {
      headers['X-API-Key'] = apiKey;
    }

    if (options.getAccessToken) {
      const accessToken = await options.getAccessToken();
      if (accessToken) {
        headers.Authorization = `Bearer ${accessToken}`;
      }
    }

    const response = await fetch(`${baseUrl}${path}`, {
      ...init,
      headers,
    });

    if (!response.ok) {
      const error = await parseError(response);
      if (
        (error.status === 401 || error.status === 403) &&
        options.onUnauthorized
      ) {
        options.onUnauthorized();
      }
      throw error;
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  };

  return {
    get: <T>(path: string) => request<T>(path),
    post: <T>(path: string, body: unknown) =>
      request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
    patch: <T>(path: string, body: unknown) =>
      request<T>(path, { method: 'PATCH', body: JSON.stringify(body) }),
    delete: (path: string) => request<void>(path, { method: 'DELETE' }),
  };
};
