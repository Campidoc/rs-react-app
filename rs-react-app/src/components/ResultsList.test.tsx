import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ResultsList from './ResultsList';
import { useSelectedItemsStore } from '../store/selectedItemsStore';

vi.mock('../store/selectedItemsStore', () => ({
  useSelectedItemsStore: vi.fn(),
}));

describe('ResultsList', () => {
  const mockToggleItem = vi.fn();
  const mockUseStore = useSelectedItemsStore as unknown as ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseStore.mockReturnValue({
      selectedIds: [],
      toggleItem: mockToggleItem,
    });
  });

  it('displays "no data" message when items array is empty', () => {
    render(
      <BrowserRouter>
        <ResultsList items={[]} />
      </BrowserRouter>
    );
    expect(screen.getByText(/no data to display/i)).toBeInTheDocument();
  });

  it('displays items when data is provided', () => {
    const testItems = [
      { id: 1, name: 'Luke Skywalker', description: 'Height: 172cm' },
      { id: 2, name: 'Darth Vader', description: 'Height: 202cm' },
    ];
    
    render(
      <BrowserRouter>
        <ResultsList items={testItems} />
      </BrowserRouter>
    );
    
    expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
    expect(screen.getByText('Darth Vader')).toBeInTheDocument();
  });

  it('calls toggleItem when checkbox is clicked', () => {
    const testItems = [{ id: 1, name: 'Luke', description: 'Height: 172cm' }];
    
    render(
      <BrowserRouter>
        <ResultsList items={testItems} />
      </BrowserRouter>
    );
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(mockToggleItem).toHaveBeenCalledWith(1);
  });
});