import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SubmissionsList } from './SubmissionsList';
import { useSubmissionStore } from '../../store/submissionStore';

vi.mock('../../store/submissionStore', () => ({
  useSubmissionStore: vi.fn(),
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

describe('SubmissionsList', () => {
  const mockUseSubmissionStore = useSubmissionStore as unknown as ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays empty state when no submissions', () => {
    mockUseSubmissionStore.mockReturnValue({
      submissions: [],
      lastSubmittedId: null,
      clearLastSubmittedId: vi.fn(),
    });

    render(<SubmissionsList />, { wrapper: createWrapper() });
    
    expect(screen.getByText(/No form submissions yet/i)).toBeInTheDocument();
  });

  it('displays submissions when data exists', () => {
    const mockSubmissions = [
      {
        id: '1',
        name: 'John Doe',
        age: 25,
        email: 'john@example.com',
        gender: 'male',
        country: 'USA',
        image: '',
        submittedAt: Date.now(),
        password: '',
        confirmPassword: '',
        terms: true,
      },
    ];

    mockUseSubmissionStore.mockReturnValue({
      submissions: mockSubmissions,
      lastSubmittedId: null,
      clearLastSubmittedId: vi.fn(),
    });

    render(<SubmissionsList />, { wrapper: createWrapper() });
    
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });
});