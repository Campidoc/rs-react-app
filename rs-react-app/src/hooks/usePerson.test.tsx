import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, it, expect, vi } from 'vitest';
import { usePerson } from './usePerson';
import { fetchPerson, type Person } from '../api/swapi';

vi.mock('../api/swapi', () => ({
  fetchPerson: vi.fn(),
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

describe('usePerson', () => {
  it('fetches person data when id is provided', async () => {
    const mockData: Person = {
      name: 'Luke',
      height: '172',
      mass: '',
      hair_color: '',
      skin_color: '',
      eye_color: '',
      birth_year: '',
      gender: '',
      url: 'https://swapi.py4e.com/api/people/1/',
    };
    const mockFetchPerson = fetchPerson as unknown as ReturnType<typeof vi.fn>;
    mockFetchPerson.mockResolvedValueOnce(mockData);

    const { result } = renderHook(() => usePerson('1'), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(mockData);
  });

  it('does not fetch when id is undefined', () => {
    const { result } = renderHook(() => usePerson(undefined), { wrapper: createWrapper() });
    expect(result.current.isLoading).toBe(false);
  });
});