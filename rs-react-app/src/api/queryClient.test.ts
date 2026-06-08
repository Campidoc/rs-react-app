import { describe, it, expect } from 'vitest';
import { queryClient } from './queryClient';

describe('queryClient', () => {
  it('should be configured with default options', () => {
    const defaultOptions = queryClient.getDefaultOptions();
    
    expect(defaultOptions.queries).toBeDefined();
    expect(defaultOptions.queries?.staleTime).toBeDefined();
    expect(defaultOptions.queries?.gcTime).toBeDefined();
    expect(defaultOptions.queries?.refetchOnWindowFocus).toBe(false);
    expect(defaultOptions.queries?.retry).toBe(1);
  });

  it('should have staleTime as number', () => {
    const defaultOptions = queryClient.getDefaultOptions();
    expect(typeof defaultOptions.queries?.staleTime).toBe('number');
  });

  it('should have gcTime as number', () => {
    const defaultOptions = queryClient.getDefaultOptions();
    expect(typeof defaultOptions.queries?.gcTime).toBe('number');
  });
});