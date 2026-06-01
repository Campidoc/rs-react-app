import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchPeople, fetchPerson, getIdFromUrl } from './swapi';

describe('swapi API', () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    global.fetch = mockFetch;
    mockFetch.mockClear();
  });

  describe('fetchPeople', () => {
    it('fetches people without search term', async () => {
      const mockResponse = { results: [{ name: 'Luke' }] };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await fetchPeople();
      expect(mockFetch).toHaveBeenCalledWith('https://swapi.py4e.com/api/people/?page=1');
      expect(result).toEqual(mockResponse);
    });

    it('fetches people with search term', async () => {
      const mockResponse = { results: [{ name: 'Luke' }] };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await fetchPeople('luke', 2);
      expect(mockFetch).toHaveBeenCalledWith('https://swapi.py4e.com/api/people/?search=luke&page=2');
      expect(result).toEqual(mockResponse);
    });

    it('throws error on failed response', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response);

      await expect(fetchPeople()).rejects.toThrow('HTTP error! status: 500');
    });
  });

  describe('fetchPerson', () => {
    it('fetches person by id', async () => {
      const mockResponse = { name: 'Luke', height: '172' };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await fetchPerson('1');
      expect(mockFetch).toHaveBeenCalledWith('https://swapi.py4e.com/api/people/1/');
      expect(result).toEqual(mockResponse);
    });

    it('throws error on failed response', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      } as Response);

      await expect(fetchPerson('999')).rejects.toThrow('HTTP error! status: 404');
    });
  });

  describe('getIdFromUrl', () => {
    it('extracts id from URL', () => {
      const url = 'https://swapi.py4e.com/api/people/25/';
      expect(getIdFromUrl(url)).toBe('25');
    });
  });
});