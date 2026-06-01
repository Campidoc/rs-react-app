import { useState } from 'react';
import { useSearchParams, Outlet } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { usePeople } from '../hooks/usePeople';
import { type Person } from '../api/swapi';
import SearchBar from '../components/SearchBar';
import ResultsList from '../components/ResultsList';
import Flyout from '../components/Flyout';

interface Item {
  id: number;
  name: string;
  description: string;
}

const MainPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [shouldCrash, setShouldCrash] = useState(false);
  const queryClient = useQueryClient();

  const currentPage = Number(searchParams.get('page')) || 1;
  const searchTerm = searchParams.get('search') || '';
  const itemsPerPage = 4;

  const { data, isLoading, isError, error } = usePeople(
    searchTerm,
    currentPage
  );

  const handleRefresh = () => {
    queryClient.invalidateQueries({
      queryKey: ['people', { search: searchTerm, page: currentPage }],
    });
  };

  const allItems: Item[] =
    data?.results?.map((person: Person) => {
      const urlParts = person.url.split('/');
      const id = parseInt(urlParts[urlParts.length - 2]);
      return {
        id,
        name: person.name,
        description: `Height: ${person.height}cm`,
      };
    }) || [];

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const items = allItems.slice(startIndex, endIndex);

  const handleSearch = (term: string) => {
    if (!term.trim()) return;
    setSearchParams({
      page: '1',
      search: term,
    });
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1) return;

    const params: { page: string; search?: string } = {
      page: newPage.toString(),
    };
    if (searchTerm) {
      params.search = searchTerm;
    }
    setSearchParams(params);
  };

  const crash = () => {
    setShouldCrash(true);
  };

  if (shouldCrash) {
    throw new Error('Test crash!');
  }

  const showPagination = !isLoading && !isError && items.length > 0;

  return (
    <div className="app" style={{ display: 'flex', gap: '20px' }}>
      <div style={{ flex: 1, minWidth: 0, maxWidth: '800px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <SearchBar onSearch={handleSearch} initialValue={searchTerm} />
        <button
            onClick={handleRefresh}
            disabled={isLoading}
            style={{
              padding: '8px 16px',
              marginLeft: '10px',
              cursor: 'pointer',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
            }}
          >
            🔄 Refresh
          </button>
        </div>
        
        {isLoading && <p>Loading...</p>}
        {isError && (
          <div className="error-message">
            Error: {error?.message || 'Failed to load data'}
          </div>
        )}
        {!isLoading && !isError && <ResultsList items={items} />}
        {showPagination && (
          <div
            style={{
              display: 'flex',
              gap: '10px',
              marginTop: '20px',
              justifyContent: 'center',
            }}
          >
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
