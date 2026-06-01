export interface Person {
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
  url: string;
}

export interface PeopleResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Person[];
}

export const fetchPeople = async (searchTerm: string = '', page: number = 1): Promise<PeopleResponse> => {
  const url = searchTerm
    ? `https://swapi.py4e.com/api/people/?search=${searchTerm}&page=${page}`
    : `https://swapi.py4e.com/api/people/?page=${page}`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const fetchPerson = async (id: string): Promise<Person> => {
  const response = await fetch(`https://swapi.py4e.com/api/people/${id}/`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const getIdFromUrl = (url: string): string => {
  const parts = url.split('/');
  return parts[parts.length - 2];
};