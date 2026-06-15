import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Film, Calendar, Info } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import { BACKEND_URL } from '../config';

export default function MovieGrid({ movies }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [genres, setGenres] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Find a featured movie (currently hard coded to oppenheimer or frist movie in the list)
  const featuredMovie = movies.find(m => m.title === 'Oppenheimer') || movies[0];

  // Unique years for filtering
  const years = ['All', ...new Set(movies.map(m => m.release_year.toString()))].sort((a, b) => b - a);

  // Fetch genres list on mount
  useEffect(() => {
    fetch(`${BACKEND_URL}/movies/genres`)
      .then(res => res.json())
      .then(data => setGenres(data))
      .catch(err => console.error('Error fetching genres:', err));
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setLoading(true);
      setError(null);
      
      let url = `${BACKEND_URL}/movies/`;
      const params = [];
      if (searchQuery) {
        params.push(`search=${encodeURIComponent(searchQuery)}`);
      }
      if (selectedYear !== 'All') {
        params.push(`release_year=${encodeURIComponent(selectedYear)}`);
      }
      if (selectedGenre !== 'All') {
        params.push(`genre=${encodeURIComponent(selectedGenre)}`);
      }
      if (params.length > 0) {
        url += `?${params.join('&')}`;
      }

      fetch(url)
        .then(res => {
          if (!res.ok) {
            throw new Error('Failed to search movies');
          }
          return res.json();
        })
        .then(data => {
          setFilteredMovies(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setError(err.message);
          setLoading(false);
        });
    }, 300); // 300ms debounce

    return () => clearTimeout(handler);
  }, [searchQuery, selectedYear, selectedGenre]);

  return (
    <div className="app-container">
      {featuredMovie && (
        <div className="hero-section">
          <ImageWithFallback 
            src={`${BACKEND_URL}/uploads/${featuredMovie.image}`} 
            alt={featuredMovie.title} 
            className="hero-bg" 
          />
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <span className="hero-tag">Featured Movie</span>
            <h1 className="hero-title">{featuredMovie.title}</h1>
            <div className="hero-meta">
              <span>{featuredMovie.release_year}</span>
              <span>•</span>
              <span>Dir. {featuredMovie.director_name}</span>
            </div>
            <Link 
              className="back-btn" 
              style={{ margin: 0, background: 'var(--accent-gradient)', color: 'var(--text-inverse)', fontWeight: 600, border: 'none', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
              to={`/movie/${featuredMovie.id}`}
            >
              <Info size={18} />
              View Details
            </Link>
          </div>
        </div>
      )}

      {/* Filters & Search Row */}
      <div className="filters-row">
        <h2 className="section-title">Explore Movies</h2>
        
        {/* Search */}
        <div className="search-bar">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search by title or director..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Genre Selector */}
        <div style={{ position: 'relative' }}>
          <select 
            value={selectedGenre} 
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="genre-select"
          >
            <option value="All">All Genres</option>
            {genres.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </div>

        {/* Year Tabs */}
        <div className="genre-tabs">
          {years.map(year => (
            <button
              key={year}
              className={`genre-tab ${selectedYear === year ? 'active' : ''}`}
              onClick={() => setSelectedYear(year)}
            >
              {year}
            </button>
          ))}
        </div>
      </div>

      {/* Movies Grid */}
      {loading ? (
        <div className="loader-container" style={{ minHeight: '200px', padding: '40px 0' }}>
          <div className="loader-spinner"></div>
          <p>Searching...</p>
        </div>
      ) : filteredMovies.length > 0 ? (
        <div className="movies-grid">
          {filteredMovies.map(movie => (
            <Link 
              key={movie.id} 
              className="movie-card"
              to={`/movie/${movie.id}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="movie-poster-wrapper">
                <ImageWithFallback 
                  src={`${BACKEND_URL}/uploads/${movie.image}`} 
                  alt={movie.title} 
                  className="movie-poster" 
                />
                <div className="movie-card-overlay">
                  <div className="movie-card-details-btn">
                    More Info
                  </div>
                </div>
              </div>
              <div className="movie-card-info">
                <h3 className="movie-card-title">{movie.title}</h3>
                <div className="movie-card-director">{movie.director_name}</div>
                <div className="movie-card-meta">
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Calendar size={13} />
                    {movie.release_year}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
          <Film size={48} style={{ marginBottom: 16, opacity: 0.5, margin: '0 auto' }} />
          <p>No movies found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
}
