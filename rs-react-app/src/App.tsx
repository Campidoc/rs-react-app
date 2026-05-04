import { Component } from 'react';
import SearchBar from './components/SearchBar';
import './App.css';

class App extends Component {
  render() {
    return (
      <div className="app">
        <SearchBar />
        <div className="results">
          The results will appear here
        </div>
      </div>
    );
  }
}

export default App;
