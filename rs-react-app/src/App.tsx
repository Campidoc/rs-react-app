import { Routes, Route, Link, useLocation } from 'react-router-dom';
import MainPage from './pages/MainPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import DetailsPage from './pages/DetailsPage';
import './App.css';

function App () {
  const location = useLocation();

    return (
      <div className="app">
        <nav style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>

        <Routes>
        <Route path="/" element={<MainPage key={location.key} />}>
          <Route path="details/:id" element={<DetailsPage />} />
        </Route>
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </div>
    );
  }

export default App;
