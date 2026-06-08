import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import FormsPage from './FormsPage';
import { useSubmissionStore } from '../store/submissionStore';

vi.mock('../store/submissionStore', () => ({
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

describe('FormsPage', () => {
  beforeEach(() => {
    const mockUseStore = useSubmissionStore as unknown as ReturnType<typeof vi.fn>;
    mockUseStore.mockReturnValue({
      submissions: [],
      lastSubmittedId: null,
      clearLastSubmittedId: vi.fn(),
    });
  });

  it('renders page title and buttons', () => {
    render(<FormsPage />, { wrapper: createWrapper() });
    
    expect(screen.getByText(/Form Demo/i)).toBeInTheDocument();
    expect(screen.getByText(/Open Uncontrolled Form/i)).toBeInTheDocument();
    expect(screen.getByText(/Open RHF \+ Zod Form/i)).toBeInTheDocument();
  });

  it('opens modal when button is clicked', () => {
    render(<FormsPage />, { wrapper: createWrapper() });
    
    const openButton = screen.getByText(/Open Uncontrolled Form/i);
    fireEvent.click(openButton);
    
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});