import { QueryClient } from '@tanstack/react-query';

const CACHE_TIME = Number(import.meta.env.VITE_CACHE_TIME) || 300000;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: CACHE_TIME,
      gcTime: CACHE_TIME,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});
