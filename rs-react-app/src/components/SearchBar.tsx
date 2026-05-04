import { Component } from 'react';
import './SearchBar.css';

interface SearchBarState {
  inputValue: string;
}

class SearchBar extends Component<{ onSearch: (term: string) => void }, SearchBarState> {
  state = {
    inputValue: '',
  };

  private lastSearchedTerm = '';

  componentDidMount() {
    const saved = localStorage.getItem('searchTerm');
    if (saved) {
      this.setState({ inputValue: saved });
      this.lastSearchedTerm = saved;
    }
  }

  handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ inputValue: event.target.value });
  };

  handleSearch = () => {
    const term = this.state.inputValue.trim();
    
    if (term === this.lastSearchedTerm) return;
    
    this.lastSearchedTerm = term;
    localStorage.setItem('searchTerm', term);
    this.props.onSearch(term);
  };

  render() {
    return (
      <div className="search-container">
        <input
          type="text"
          value={this.state.inputValue}
          onChange={this.handleInputChange}
          placeholder="Search..."
        />
        <button onClick={this.handleSearch}>Search</button>
      </div>
    );
  }
}

export default SearchBar;
