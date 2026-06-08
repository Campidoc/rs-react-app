import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { UncontrolledForm } from './UncontrolledForm';
import { useSubmissionStore } from '../../store/submissionStore';
import { useCountries } from '../../hooks/useCountries';

vi.mock('../../store/submissionStore', () => ({
  useSubmissionStore: vi.fn(),
}));

vi.mock('../../hooks/useCountries', () => ({
  useCountries: vi.fn(),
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

describe('UncontrolledForm', () => {
  const mockAddSubmission = vi.fn();
  const mockOnSuccess = vi.fn();
  const mockUseSubmissionStore = useSubmissionStore as unknown as ReturnType<typeof vi.fn>;
  const mockUseCountries = useCountries as unknown as ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseSubmissionStore.mockReturnValue({
      addSubmission: mockAddSubmission,
    });
    mockUseCountries.mockReturnValue({
      countries: ['USA', 'Canada', 'UK'],
      loading: false,
    });
  });

  it('renders the form', () => {
    render(<UncontrolledForm onSuccess={mockOnSuccess} />, { wrapper: createWrapper() });
    
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  it('shows validation error on empty name', async () => {
    render(<UncontrolledForm onSuccess={mockOnSuccess} />, { wrapper: createWrapper() });
    
    const submitButton = screen.getByRole('button', { name: /submit/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Name is required/i)).toBeInTheDocument();
    });
  });
});