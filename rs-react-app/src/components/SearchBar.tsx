import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './SearchBar.css';

interface SearchBarProps {
  onSearch: (term: string) => void;
  initialValue?: string;
}

const SearchBar = ({ onSearch, initialValue = '' }: SearchBarProps) => {
  const [savedTerm, setSavedTerm] = useLocalStorage('searchTerm', '');
  const [inputValue, setInputValue] = useState(() => {
    return initialValue || savedTerm;
  });
  
  const [lastSearchedTerm, setLastSearchedTerm] = useState(() => {
    return initialValue || savedTerm;
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleSearch = () => {
    const term = inputValue.trim();
    
    if (term === lastSearchedTerm) return;
    
    setLastSearchedTerm(term);
    setSavedTerm(term);
    onSearch(term);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="Search..."
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
};

export default SearchBar;