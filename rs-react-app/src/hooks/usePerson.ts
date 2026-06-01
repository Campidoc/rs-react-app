import { useQuery } from '@tanstack/react-query';
import { fetchPerson } from '../api/swapi';

export const usePerson = (id: string | undefined) => {
  return useQuery({
    queryKey: ['person', id],
    queryFn: () => fetchPerson(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};