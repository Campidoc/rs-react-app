import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SearchBar from './SearchBar';

beforeEach(() => {
  let store: Record<string, string> = {};
  
  const mockLocalStorage: Storage = {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
    length: 0,
    key: (index: number) => Object.keys(store)[index] ?? null,
  };
  
  Object.defineProperty(window, 'localStorage', {
    value: mockLocalStorage,
    writable: true,
    configurable: true,
  });
});

describe('SearchBar', () => {
  it('renders input and button', () => {
    render(<SearchBar onSearch={() => {}} />);
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('updates input when user types', () => {
    render(<SearchBar onSearch={() => {}} />);
    const input = screen.getByPlaceholderText(/search/i);
    
    fireEvent.change(input, { target: { value: 'Luke' } });
    expect(input).toHaveValue('Luke');
  });

  it('calls onSearch with trimmed value on button click', () => {
    const mockOnSearch = vi.fn();
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText(/search/i);
    fireEvent.change(input, { target: { value: '  Leia  ' } });
    
    fireEvent.click(screen.getByRole('button'));
    expect(mockOnSearch).toHaveBeenCalledWith('Leia');
  });

  it('saves search term to localStorage when search button is clicked', () => {
    const mockOnSearch = vi.fn();
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText(/search/i);
    fireEvent.change(input, { target: { value: 'Yoda' } });
    fireEvent.click(screen.getByRole('button'));
    
    expect(localStorage.getItem('searchTerm')).toBe('Yoda');
  });

  it('loads saved search term from localStorage on mount', () => {
    localStorage.setItem('searchTerm', 'R2-D2');
    
    render(<SearchBar onSearch={() => {}} />);
    const input = screen.getByPlaceholderText(/search/i);
    
    expect(input).toHaveValue('R2-D2');
  });
});