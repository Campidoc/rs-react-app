import { Component } from 'react';
import './SearchBar.css';

interface SearchBarState {
  inputValue: string;
}

class SearchBar extends Component {
  state: SearchBarState = {
    inputValue: '',
  };

  componentDidMount() {
    const savedSearchTerm = localStorage.getItem('searchTerm');
    if (savedSearchTerm) {
      this.setState({ inputValue: savedSearchTerm });
    }
  }

  handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ inputValue: event.target.value });
  };

  handleSearch = () => {
    const trimmedTerm = this.state.inputValue.trim();
    localStorage.setItem('searchTerm', trimmedTerm);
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
