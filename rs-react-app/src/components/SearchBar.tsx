import { useState } from 'react';
import './SearchBar.css';

interface SearchBarProps {
  onSearch: (term: string) => void;
  initialValue?: string;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [inputValue, setInputValue] = useState(() => {
    return localStorage.getItem('searchTerm') || '';
  });
  
  const [lastSearchedTerm, setLastSearchedTerm] = useState(() => {
    return localStorage.getItem('searchTerm') || '';
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleSearch = () => {
    const term = inputValue.trim();
    
    if (term === lastSearchedTerm) return;
    
    setLastSearchedTerm(term);
    localStorage.setItem('searchTerm', term);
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