import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import { ThemeProvider } from './ThemeProvider';
import { ThemeContext } from './ThemeContext';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

const TestConsumer = () => {
  return (
    <ThemeContext.Consumer>
      {(value) => (
        <div>
          <span data-testid="theme-value">{value?.theme}</span>
          <button onClick={value?.toggleTheme}>Toggle</button>
        </div>
      )}
    </ThemeContext.Consumer>
  );
};

describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    vi.clearAllMocks();
  });

  it('provides initial theme from localStorage', () => {
    localStorage.setItem('theme', 'dark');
    
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );
    
    expect(screen.getByTestId('theme-value')).toHaveTextContent('dark');
  });

  it('defaults to light theme when no saved theme', () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );
    
    expect(screen.getByTestId('theme-value')).toHaveTextContent('light');
  });

  it('toggles theme when button is clicked', () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );
    
    const toggleButton = screen.getByText('Toggle');
    expect(screen.getByTestId('theme-value')).toHaveTextContent('light');
    
    fireEvent.click(toggleButton);
    expect(screen.getByTestId('theme-value')).toHaveTextContent('dark');
  });

  it('saves theme to localStorage when toggled', () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );
    
    const toggleButton = screen.getByText('Toggle');
    fireEvent.click(toggleButton);
    
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('sets data-theme attribute on document element', () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );
    
    const toggleButton = screen.getByText('Toggle');
    fireEvent.click(toggleButton);
    
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});