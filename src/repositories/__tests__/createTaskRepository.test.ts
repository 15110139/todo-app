import { shouldUseInMemoryRepository } from '@/src/config/api';
import { createTaskRepository } from '@/src/repositories/createTaskRepository';
import { InMemoryTaskRepository } from '@/src/repositories/InMemoryTaskRepository';
import { ApiTaskRepository } from '@/src/repositories/ApiTaskRepository';

jest.mock('@/src/config/api', () => ({
  shouldUseInMemoryRepository: jest.fn(),
  getApiBaseUrl: jest.fn(() => 'http://localhost:3000'),
  getApiKey: jest.fn(),
}));

const mockShouldUseInMemory = shouldUseInMemoryRepository as jest.MockedFunction<
  typeof shouldUseInMemoryRepository
>;

describe('createTaskRepository', () => {
  beforeEach(() => {
    mockShouldUseInMemory.mockReset();
  });

  it('returns InMemoryTaskRepository when in-memory mode is enabled', () => {
    mockShouldUseInMemory.mockReturnValue(true);

    const repo = createTaskRepository();
    expect(repo).toBeInstanceOf(InMemoryTaskRepository);
  });

  it('returns ApiTaskRepository when API mode is enabled', () => {
    mockShouldUseInMemory.mockReturnValue(false);

    const repo = createTaskRepository();
    expect(repo).toBeInstanceOf(ApiTaskRepository);
  });
});
