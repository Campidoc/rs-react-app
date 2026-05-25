import { useState, useCallback } from 'react';
import { useSearchParams, Outlet } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import ResultsList from '../components/ResultsList';
import Flyout from '../components/Flyout';

interface Person {
  name: string;
  height: string;
  url: string;
}

interface Item {
  id: number;
  name: string;
  description: string;
}

const MainPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shouldCrash, setShouldCrash] = useState(false);

  const currentPage = Number(searchParams.get('page')) || 1;
  const searchTerm = searchParams.get('search') || '';
  const itemsPerPage = 4;

  const fetchData = useCallback(async (term: string, page: number) => {
    setLoading(true);
    setError(null);

    try {
      const url = term
        ? `https://swapi.py4e.com/api/people/?search=${term}`
        : 'https://swapi.py4e.com/api/people/';

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      const allItems = (data.results as Person[]).map((person) => {
      const urlParts = person.url.split('/');
      const id = parseInt(urlParts[urlParts.length - 2]);
      
      return {
        id,
        name: person.name,
        description: `Height: ${person.height}cm`,
      };
    });

    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedItems = allItems.slice(startIndex, endIndex);

      setItems(paginatedItems);
    } catch (err) {
      console.error('API error:', err);
      setError(err instanceof Error ? err.message : 'Failed to load data');
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [itemsPerPage]);

  useState(() => {
    fetchData(searchTerm, currentPage);
  });

  const handleSearch = (term: string) => {
    if (!term.trim()) return;
    setSearchParams({ 
      page: '1',
      search: term 
    });
    fetchData(term, 1);
  };
  
  const handlePageChange = (newPage: number) => {
    if (newPage < 1) return;
    
    const params: { page: string; search?: string } = { page: newPage.toString() };
    if (searchTerm) {
      params.search = searchTerm;
    }
    setSearchParams(params);
    
    fetchData(searchTerm, newPage);
  };

  const crash = () => {
    setShouldCrash(true);
  };

  if (shouldCrash) {
    throw new Error('Test crash!');
  }

  const showPagination = !loading && !error && items.length > 0;

  return (
    <div className="app" style={{ display: 'flex', gap: '20px' }}>
      <div style={{ flex: 1 }}>
        <SearchBar onSearch={handleSearch} initialValue={searchTerm} />
        {loading && <p>Loading...</p>}
        {error && <div className="error-message">Error: {error}</div>}
        {!loading && !error && <ResultsList items={items} />}
        {showPagination && (
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px', justifyContent: 'center' }}>
            <button 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span>Page {currentPage}</span>
            <button 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={items.length < itemsPerPage}
            >
              Next
            </button>
          </div>
        )}
        <Flyout items={items} />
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
      <Outlet />
    </div>
  );
};

export default MainPage;