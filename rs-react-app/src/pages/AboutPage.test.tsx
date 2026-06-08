import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import AboutPage from './AboutPage';

describe('AboutPage', () => {
  it('renders author information', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    );
    
    expect(screen.getByText(/Author/i)).toBeInTheDocument();
    expect(screen.getByText(/RS School React Course/i)).toBeInTheDocument();
  });

  it('contains a link to RS School course', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    );
    
    const link = screen.getByRole('link', { name: /RS School React Course/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', 'https://rs.school/react/');
  });
});