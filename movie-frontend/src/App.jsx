import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Clapperboard, RefreshCw, AlertTriangle } from 'lucide-react';
import MovieGrid from './components/MovieGrid';
import MovieDetails from './components/MovieDetails';
import ActorProfile from './components/ActorProfile';
import DirectorProfile from './components/DirectorProfile';
import { BACKEND_URL } from './config';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all the movies
  const fetchMovies = () => {
    setLoading(true);
    setError(null);
    fetch(`${BACKEND_URL}/movies/`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to load movies database');
        }
        return res.json();
      })
      .then(data => {
        setMovies(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <BrowserRouter>
      <nav className="navbar">
        <div className="app-container navbar-content">
          <Link to="/" className="logo">
            <Clapperboard size={26} />
            <span>MovieExplorer</span>
          </Link>
        </div>
      </nav>

      <main style={{ flexGrow: 1, paddingBottom: '60px' }}>
        {loading ? (
          <div className="loader-container">
            <div className="loader-spinner"></div>
            <p>sit tight, getting all the movies</p>
          </div>
        ) : error ? (
          <div className="app-container" style={{ textAlign: 'center', padding: '100px 24px' }}>
            <AlertTriangle size={48} style={{ color: '#ef4444', marginBottom: 16, margin: '0 auto' }} />
            <h2 style={{ fontSize: '24px', marginBottom: 12 }}>Unable to Connect to Backend</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
              Please ensure that your backend is running on <code style={{ color: 'var(--accent-primary)' }}>{BACKEND_URL}</code>.
            </p>
            <button 
              className="back-btn" 
              style={{ margin: '0 auto', display: 'flex', gap: 8, background: 'var(--accent-primary)', color: 'var(--text-inverse)', border: 'none', fontWeight: 600 }}
              onClick={fetchMovies}
            >
              <RefreshCw size={16} /> Retry Connection
            </button>
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<MovieGrid movies={movies} />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/actor/:id" element={<ActorProfile movies={movies} />} />
            <Route path="/director/:id" element={<DirectorProfile movies={movies} />} />
          </Routes>
        )}
      </main>

      {/* <footer className="footer">
        <div className="app-container">
          <p>© {new Date().getFullYear()} MovieExplorer. Built with React & FastAPI.</p>
        </div>
      </footer> */}
    </BrowserRouter>
  );
}

export default App;
