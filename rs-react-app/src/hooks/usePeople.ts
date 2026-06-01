import { useQuery } from '@tanstack/react-query';
import { fetchPeople, type PeopleResponse } from '../api/swapi';

export const usePeople = (searchTerm: string = '', page: number = 1) => {
  return useQuery<PeopleResponse>({
    queryKey: ['people', { search: searchTerm, page }],
    queryFn: () => fetchPeople(searchTerm, page),
    staleTime: 5 * 60 * 1000,
  });
};

usePeople.displayName = 'usePeople';