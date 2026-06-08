import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useCountries } from './useCountries';

describe('useCountries', () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    global.fetch = mockFetch;
    mockFetch.mockClear();
  });

  it('fetches countries successfully', async () => {
    const mockData = [
      { name: { common: 'Russia' } },
      { name: { common: 'Poland' } },
    ];
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    } as Response);

    const { result } = renderHook(() => useCountries());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.countries).toContain('Russia');
      expect(result.current.countries).toContain('Poland');
    });
  });

  it('handles fetch error and returns fallback countries', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => useCountries());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.countries.length).toBeGreaterThan(0);
      expect(Array.isArray(result.current.countries)).toBe(true);
    });
  });
});