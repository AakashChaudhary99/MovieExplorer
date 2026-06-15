import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import { BACKEND_URL } from '../config';

export default function DirectorProfile({ movies }) {
  const { id: directorId } = useParams();
  const [director, setDirector] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${BACKEND_URL}/director/${directorId}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch director details');
        }
        return res.json();
      })
      .then(data => {
        setDirector(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [directorId]);

  if (loading) {
    return (
      <div className="app-container">
        <div className="loader-container">
          <div className="loader-spinner"></div>
          <p>Loading director profile...</p>
        </div>
      </div>
    );
  }

  if (error || !director) {
    return (
      <div className="app-container">
        <Link 
          to="/" 
          className="back-btn"
          style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
        >
          <ArrowLeft size={16} /> Back to Movies
        </Link>
        <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
          <p>Error: {error || 'Director profile not found'}</p>
        </div>
      </div>
    );
  }

  // Enrich movies list with cached details (e.g. release year)
  const enrichedMovies = director.movies.map(movie => {
    const cached = movies.find(m => m.id === movie.id);
    return {
      ...movie,
      release_year: cached ? cached.release_year : 'N/A'
    };
  });

  return (
    <div className="app-container">
      <Link 
        to="/" 
        className="back-btn"
        style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
      >
        <ArrowLeft size={16} /> Back to Movies
      </Link>

      {/* Director Profile Header */}
      <div className="profile-card">
        <div className="profile-avatar-large">
          {director.name.charAt(0)}
        </div>
        <div className="profile-info">
          <h1>{director.name}</h1>
          <p style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>Director / Filmmaker</p>
          <div className="profile-dob" style={{ marginTop: '4px' }}>
            Renowned filmmaker behind {enrichedMovies.length} major feature film{enrichedMovies.length !== 1 ? 's' : ''} in our database.
          </div>
        </div>
      </div>

      {/* Directed Movies Grid */}
      <div className="cast-section">
        <h2 className="section-title">Directed Movies</h2>
        {enrichedMovies.length > 0 ? (
          <div className="movies-grid" style={{ marginTop: '20px' }}>
            {enrichedMovies.map(movie => (
              <Link 
                key={movie.id} 
                className="movie-card"
                to={`/movie/${movie.id}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="movie-poster-wrapper">
                  <ImageWithFallback 
                    src={movie.image ? `${BACKEND_URL}/uploads/${movie.image}` : null} 
                    alt={movie.name} 
                    className="movie-poster" 
                  />
                  <div className="movie-card-overlay">
                    <div className="movie-card-details-btn">
                      View Movie details
                    </div>
                  </div>
                </div>
                <div className="movie-card-info">
                  <h3 className="movie-card-title">{movie.name}</h3>
                  <div className="movie-card-director">{director.name}</div>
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
          <p style={{ color: 'var(--text-muted)', marginTop: '12px' }}>No movies listed for this director.</p>
        )}
      </div>
    </div>
  );
}
