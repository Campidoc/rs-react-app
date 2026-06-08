import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import DetailsPage from './DetailsPage';
import { usePerson } from '../hooks/usePerson';

vi.mock('../hooks/usePerson', () => ({
  usePerson: vi.fn(),
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </BrowserRouter>
  );
  Wrapper.displayName = 'Wrapper';
  return Wrapper;
};

const renderWithRouter = (ui: React.ReactElement, { route = '/' } = {}) => {
  window.history.pushState({}, 'Test page', route);
  return render(ui, { wrapper: createWrapper() });
};

describe('DetailsPage', () => {
  const mockUsePerson = usePerson as unknown as ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state', () => {
    mockUsePerson.mockReturnValue({
      data: null,
      isLoading: true,
      isError: false,
      error: null,
    });

    renderWithRouter(
      <Routes>
        <Route path="/details/:id" element={<DetailsPage />} />
      </Routes>,
      { route: '/details/1' }
    );

    expect(screen.getByText(/Loading details/i)).toBeInTheDocument();
  });

  it('shows error state', async () => {
    mockUsePerson.mockReturnValue({
      data: null,
      isLoading: false,
      isError: true,
      error: { message: 'Failed to load' },
    });

    renderWithRouter(
      <Routes>
        <Route path="/details/:id" element={<DetailsPage />} />
      </Routes>,
      { route: '/details/1' }
    );

    await waitFor(() => {
      expect(screen.getByText(/Error/i)).toBeInTheDocument();
    });
  });

  it('displays character details when data is loaded', async () => {
    const mockDetails = {
      name: 'Luke Skywalker',
      height: '172',
      mass: '77',
      hair_color: 'blond',
      eye_color: 'blue',
      birth_year: '19BBY',
    };

    mockUsePerson.mockReturnValue({
      data: mockDetails,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter(
      <Routes>
        <Route path="/details/:id" element={<DetailsPage />} />
      </Routes>,
      { route: '/details/1' }
    );

    await waitFor(() => {
      expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
      expect(screen.getByText((content) => content.includes('172') && content.includes('cm'))).toBeInTheDocument();
      expect(screen.getByText((content) => content.includes('77') && content.includes('kg'))).toBeInTheDocument();
    });
  });
});