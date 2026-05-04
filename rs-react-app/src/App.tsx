import { Component } from 'react';
import SearchBar from './components/SearchBar';
import ResultsList from './components/ResultsList';
import './App.css';

interface Person {
  name: string;
  height: string;
}

interface AppState {
  items: Array<{ name: string; description: string }>;
  loading: boolean;
}

class App extends Component<object, AppState> {
  state = {
    items: [],
    loading: false,
  };

  componentDidMount() {
    this.fetchData('');
  }

  fetchData = async (searchTerm: string) => {
    this.setState({ loading: true });

    try {
      const url = searchTerm 
        ? `https://swapi.py4e.com/api/people/?search=${searchTerm}`
        : 'https://swapi.py4e.com/api/people/';
      
      const response = await fetch(url);
      const data = await response.json();

      const items = (data.results as Person[]).map((person) => ({
        name: person.name,
        description: `Height: ${person.height}cm`,
      }));

      this.setState({ items, loading: false });
    } catch (error) {
      console.error('API error:', error);
      this.setState({ loading: false });
    }
  };

  handleSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    this.fetchData(searchTerm);
  };

  render() {
    return (
      <div className="app">
        <SearchBar onSearch={this.handleSearch} />
        {this.state.loading && <p>Loading...</p>}
        <ResultsList items={this.state.items} />
      </div>
    );
  }
}

export default App;