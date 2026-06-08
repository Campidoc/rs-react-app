import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, it, expect, vi } from 'vitest';
import { usePeople } from './usePeople';
import { fetchPeople, type PeopleResponse } from '../api/swapi';

vi.mock('../api/swapi', () => ({
  fetchPeople: vi.fn(),
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  Wrapper.displayName = 'QueryClientWrapper';
  
  return Wrapper;
};

describe('usePeople', () => {
  it('fetches people data successfully', async () => {
    const mockData: PeopleResponse = {
      count: 1,
      next: null,
      previous: null,
      results: [{ name: 'Luke', height: '172', mass: '', hair_color: '', skin_color: '', eye_color: '', birth_year: '', gender: '', url: 'https://swapi.py4e.com/api/people/1/' }],
    };
    const mockFetchPeople = fetchPeople as unknown as ReturnType<typeof vi.fn>;
    mockFetchPeople.mockResolvedValueOnce(mockData);

    const { result } = renderHook(() => usePeople('', 1), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(mockData);
  });
});