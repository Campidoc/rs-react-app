import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from './App';
import { usePeople } from '../src/hooks/usePeople';
import type { PeopleResponse } from '../src/api/swapi';

vi.mock('../src/hooks/usePeople', () => ({
  usePeople: vi.fn(),
}));

vi.mock('../src/hooks/usePerson', () => ({
  usePerson: vi.fn(),
}));

const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const renderWithProviders = (ui: React.ReactElement) => {
  const testQueryClient = createTestQueryClient();
  return render(
    <BrowserRouter>
      <QueryClientProvider client={testQueryClient}>
        {ui}
      </QueryClientProvider>
    </BrowserRouter>
  );
};

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders search input', () => {
    const mockUsePeople = usePeople as unknown as ReturnType<typeof vi.fn>;
    mockUsePeople.mockReturnValue({
      data: null,
      isLoading: false,
      isError: false,
      error: null,
    });
    
    renderWithProviders(<App />);
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
  });

  it('displays characters after successful API call', async () => {
    const mockData: PeopleResponse = {
      count: 1,
      next: null,
      previous: null,
      results: [
        { name: 'Luke', height: '172', mass: '', hair_color: '', skin_color: '', eye_color: '', birth_year: '', gender: '', url: 'https://swapi.py4e.com/api/people/1/' },
      ],
    };
    
    const mockUsePeople = usePeople as unknown as ReturnType<typeof vi.fn>;
    mockUsePeople.mockReturnValue({
      data: mockData,
      isLoading: false,
      isError: false,
      error: null,
    });
    
    renderWithProviders(<App />);
    
    await waitFor(() => {
      expect(screen.getByText('Luke')).toBeInTheDocument();
    });
  });

  it('displays error message on API failure', async () => {
    const mockUsePeople = usePeople as unknown as ReturnType<typeof vi.fn>;
    mockUsePeople.mockReturnValue({
      data: null,
      isLoading: false,
      isError: true,
      error: { message: 'Network error' },
    });
    
    renderWithProviders(<App />);
    
    await waitFor(() => {
      expect(screen.getByText(/Network error/i)).toBeInTheDocument();
    });
  });
});