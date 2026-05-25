import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from './App';

const mockFetch = vi.fn();

beforeEach(() => {
  global.fetch = mockFetch;
  mockFetch.mockClear();
});

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe('App', () => {
  it('renders search input', () => {
    renderWithRouter(<App />);
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
  });

  it('displays characters after successful API call', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [{ name: 'Luke', height: '172' }],
      }),
    } as Response);
    
    renderWithRouter(<App />);
    
    await waitFor(() => {
      expect(screen.getByText('Luke')).toBeInTheDocument();
    });
  });

  it('displays error message on API failure', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));
    
    renderWithRouter(<App />);
    
    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });
});