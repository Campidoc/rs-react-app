import { useQuery } from '@tanstack/react-query';
import { fetchPerson, type Person } from '../api/swapi';

export const usePerson = (id: string | undefined) => {
  return useQuery<Person>({
    queryKey: ['person', id],
    queryFn: () => fetchPerson(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

usePerson.displayName = 'usePerson';