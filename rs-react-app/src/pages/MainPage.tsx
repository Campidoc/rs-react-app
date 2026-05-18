import { useState, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import ResultsList from '../components/ResultsList';

interface Person {
  name: string;
  height: string;
}

interface Item {
  name: string;
  description: string;
}

const MainPage = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shouldCrash, setShouldCrash] = useState(false);

  const fetchData = useCallback(async (searchTerm: string) => {
    setLoading(true);
    setError(null);

    try {
      const url = searchTerm
        ? `https://swapi.py4e.com/api/people/?search=${searchTerm}`
        : 'https://swapi.py4e.com/api/people/';

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      const fetchedItems = (data.results as Person[]).map((person) => ({
        name: person.name,
        description: `Height: ${person.height}cm`,
      }));

      setItems(fetchedItems);
      setLoading(false);
      setError(null);
    } catch (err) {
      console.error('API error:', err);
      setError(err instanceof Error ? err.message : 'Failed to load data');
      setLoading(false);
      setItems([]);
    }
  }, []);

  useState(() => {
    fetchData('');
  });

  const handleSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    fetchData(searchTerm);
  };

  const crash = () => {
    setShouldCrash(true);
  };

  if (shouldCrash) {
    throw new Error('Test crash!');
  }

  return (
    <div className="app">
      <SearchBar onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
      {error && <div className="error-message">Error: {error}</div>}
      {!loading && !error && <ResultsList items={items} />}
      <button
        onClick={crash}
        style={{
          marginTop: '20px',
          padding: '10px',
          backgroundColor: 'red',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Simulate Error
      </button>
    </div>
  );
};

export default MainPage;