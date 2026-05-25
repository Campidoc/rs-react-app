import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import ResultsList from './ResultsList';

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe('ResultsList', () => {
  it('displays "no data" message when items array is empty', () => {
    const emptyItems: Array<{ name: string; description: string }> = [];
    
    renderWithRouter(<ResultsList items={emptyItems} />);
    
    const message = screen.getByText(/No data/i);
    expect(message).toBeInTheDocument();
  });

  it('displays a list of items when data is provided', () => {
    const testItems = [
      { name: 'Luke Skywalker', description: 'Height: 172cm' },
      { name: 'Darth Vader', description: 'Height: 202cm' },
    ];
    
    renderWithRouter(<ResultsList items={testItems} />);
    
    expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
    expect(screen.getByText('Height: 172cm')).toBeInTheDocument();
    expect(screen.getByText('Darth Vader')).toBeInTheDocument();
    expect(screen.getByText('Height: 202cm')).toBeInTheDocument();
  });
});