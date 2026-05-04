import { Component } from 'react';
import SearchBar from './components/SearchBar';
import ResultsList from './components/ResultsList';
import './App.css';

class App extends Component {
  render() {
    return (
      <div className="app">
        <SearchBar />
        <ResultsList />
      </div>
    );
  }
}

export default App;
