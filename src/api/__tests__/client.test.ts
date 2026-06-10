import { createApiClient } from '@/src/api/client';
import { ApiClientError } from '@/src/api/types';

describe('createApiClient', () => {
  const baseUrl = 'https://api.example.com';
  const mockFetch = jest.fn();

  beforeEach(() => {
    mockFetch.mockReset();
    globalThis.fetch = mockFetch as unknown as typeof fetch;
  });

  it('GET returns parsed JSON', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => [{ id: '1', title: 'Task' }],
    });

    const client = createApiClient({ baseUrl });
    const result = await client.get<unknown[]>('/v1/tasks');

    expect(result).toHaveLength(1);
    expect(mockFetch).toHaveBeenCalledWith(
      'https://api.example.com/v1/tasks',
      expect.objectContaining({ headers: expect.any(Object) })
    );
  });

  it('attaches Authorization header when getAccessToken returns a token', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => [],
    });

    const client = createApiClient({
      baseUrl,
      getAccessToken: async () => 'test-token',
    });

    await client.get('/v1/tasks');

    expect(mockFetch).toHaveBeenCalledWith(
      'https://api.example.com/v1/tasks',
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer test-token',
        }),
      })
    );
  });

  it('throws ApiClientError on 500', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({
        error: { code: 'SERVER_ERROR', message: 'Server unavailable' },
      }),
    });

    const client = createApiClient({ baseUrl });

    await expect(client.get('/v1/tasks')).rejects.toMatchObject({
      status: 500,
      code: 'SERVER_ERROR',
      message: 'Server unavailable',
    });
  });

  it('throws ApiClientError with validation details on 400', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid input',
          details: [{ field: 'title', message: 'Title is required' }],
        },
      }),
    });

    const client = createApiClient({ baseUrl });

    try {
      await client.post('/v1/tasks', { title: '' });
      fail('expected error');
    } catch (error) {
      expect(error).toBeInstanceOf(ApiClientError);
      expect((error as ApiClientError).details[0].field).toBe('title');
    }
  });

  it('calls onUnauthorized on 401', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => ({
        error: { code: 'UNAUTHORIZED', message: 'Invalid token' },
      }),
    });

    const onUnauthorized = jest.fn();
    const client = createApiClient({ baseUrl, onUnauthorized });

    await expect(client.get('/v1/tasks')).rejects.toBeInstanceOf(ApiClientError);
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });

  it('calls onUnauthorized on 403', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 403,
      json: async () => ({
        error: { code: 'FORBIDDEN', message: 'Access denied' },
      }),
    });

    const onUnauthorized = jest.fn();
    const client = createApiClient({ baseUrl, onUnauthorized });

    await expect(client.get('/v1/tasks')).rejects.toBeInstanceOf(ApiClientError);
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });
});
