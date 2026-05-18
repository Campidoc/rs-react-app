import { Component } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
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
  error: string | null;
  shouldCrash: boolean;
}

class App extends Component<object, AppState> {
  state = {
    items: [],
    loading: false,
    error: null,
    shouldCrash: false,
  };

  crash = () => {
    this.setState({ shouldCrash: true });
  };

  componentDidMount() {
    this.fetchData('');
  }

  fetchData = async (searchTerm: string) => {
    this.setState({ loading: true, error: null });

    try {
      const url = searchTerm
        ? `https://swapi.py4e.com/api/people/?search=${searchTerm}`
        : 'https://swapi.py4e.com/api/people/';

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      const items = (data.results as Person[]).map((person) => ({
        name: person.name,
        description: `Height: ${person.height}cm`,
      }));

      this.setState({ items, loading: false, error: null });
    } catch (error) {
      console.error('API error:', error);
      this.setState({
        error: error instanceof Error ? error.message : 'Failed to load data',
        loading: false,
        items: [],
      });
    }
  };

  handleSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    this.fetchData(searchTerm);
  };

  render() {
    if (this.state.shouldCrash) {
      throw new Error('Test crash!');
    }

    const { items, loading, error } = this.state;

    const MainContent = () => (
      <>
        <SearchBar onSearch={this.handleSearch} />
        {loading && <p>Loading...</p>}
        {error && <div className="error-message">Error: {error}</div>}
        {!loading && !error && <ResultsList items={items} />}
        <button
         onClick={this.crash}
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
      </>
    );

    const AboutPage = () => (
      <div>
        <h1>About Page</h1>
        <p>Author: Kirill Kravchenko</p>
        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noopener noreferrer">
          RS School React Course
        </a>
      </div>
    );

    const NotFoundPage = () => (
      <div>
        <h1>404 - Page Not Found</h1>
        <Link to="/">Go back to home</Link>
      </div>
    );

    return (
      <div className="app">
        <nav style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>

        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    );
  }
}

export default App;
