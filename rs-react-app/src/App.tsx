import { useContext } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { ThemeContext } from './context/ThemeContext';
import MainPage from './pages/MainPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import DetailsPage from './pages/DetailsPage';
import FormsPage from './pages/FormsPage';
import './App.css';

function App () {
  const location = useLocation();
  const themeContext = useContext(ThemeContext);
  const theme = themeContext?.theme ?? 'light';
  const toggleTheme = themeContext?.toggleTheme ?? (() => {});

    return (
      <div className="app">
        <nav style={{ display: 'flex', gap: '20px', marginBottom: '20px', alignItems: 'center', justifyContent: 'space-around' }}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/forms">Forms</Link>
<button onClick={toggleTheme} className="theme-toggle">
  {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
</button>
        </nav>

        <Routes>
        <Route path="/" element={<MainPage key={location.key} />}>
          <Route path="details/:id" element={<DetailsPage />} />
        </Route>
        <Route path="/about" element={<AboutPage />} />
        <Route path="/forms" element={<FormsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </div>
    );
  }

export default App;
