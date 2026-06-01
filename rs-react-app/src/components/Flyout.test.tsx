import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Flyout from './Flyout';
import { useSelectedItemsStore } from '../store/selectedItemsStore';

vi.mock('../store/selectedItemsStore', () => ({
  useSelectedItemsStore: vi.fn(),
}));

describe('Flyout', () => {
  const mockClearAll = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not render when no items selected', () => {
    const mockUseStore = useSelectedItemsStore as unknown as ReturnType<typeof vi.fn>;
    mockUseStore.mockReturnValue({
      selectedIds: [],
      clearAll: mockClearAll,
    });

    const { container } = render(
      <BrowserRouter>
        <Flyout items={[]} />
      </BrowserRouter>
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders when items are selected', () => {
    const mockUseStore = useSelectedItemsStore as unknown as ReturnType<typeof vi.fn>;
    mockUseStore.mockReturnValue({
      selectedIds: [1],
      clearAll: mockClearAll,
    });

    render(
      <BrowserRouter>
        <Flyout items={[{ id: 1, name: 'Luke', description: 'Height: 172cm' }]} />
      </BrowserRouter>
    );
    expect(screen.getByText(/Selected: 1 items/i)).toBeInTheDocument();
    expect(screen.getByText('Unselect all')).toBeInTheDocument();
    expect(screen.getByText('Download CSV')).toBeInTheDocument();
  });

  it('calls clearAll when Unselect all button is clicked', () => {
    const mockUseStore = useSelectedItemsStore as unknown as ReturnType<typeof vi.fn>;
    mockUseStore.mockReturnValue({
      selectedIds: [1],
      clearAll: mockClearAll,
    });

    render(
      <BrowserRouter>
        <Flyout items={[{ id: 1, name: 'Luke', description: 'Height: 172cm' }]} />
      </BrowserRouter>
    );

    const unselectButton = screen.getByText('Unselect all');
    fireEvent.click(unselectButton);
    expect(mockClearAll).toHaveBeenCalledTimes(1);
  });

  it('download button exists and is clickable', () => {
    const mockUseStore = useSelectedItemsStore as unknown as ReturnType<typeof vi.fn>;
    mockUseStore.mockReturnValue({
      selectedIds: [1],
      clearAll: mockClearAll,
    });

    render(
      <BrowserRouter>
        <Flyout items={[{ id: 1, name: 'Luke', description: 'Height: 172cm' }]} />
      </BrowserRouter>
    );

    const downloadButton = screen.getByText('Download CSV');
    expect(downloadButton).toBeInTheDocument();
    
    expect(downloadButton).not.toBeDisabled();
  });
});