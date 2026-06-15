import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import { BACKEND_URL } from '../config';

export default function ActorProfile({ movies }) {
  const { id: actorId } = useParams();
  const [actor, setActor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${BACKEND_URL}/actor/${actorId}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch actor profile');
        }
        return res.json();
      })
      .then(data => {
        setActor(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [actorId]);

  if (loading) {
    return (
      <div className="app-container">
        <div className="loader-container">
          <div className="loader-spinner"></div>
          <p>Loading actor profile...</p>
        </div>
      </div>
    );
  }

  if (error || !actor) {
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
          <p>Error: {error || 'Actor profile not found'}</p>
        </div>
      </div>
    );
  }

  // Helper to enrich actor's movie list with cached details (image, director, year)
  const enrichedMovies = actor.movies.map(movie => {
    const cached = movies.find(m => m.id === movie.id);
    return {
      ...movie,
      image: cached ? cached.image : null,
      director_name: cached ? cached.director_name : 'Unknown Director',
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

      <div className="profile-card">
        <div className="profile-avatar-large">
          {actor.name.charAt(0)}
        </div>
        <div className="profile-info">
          <h1>{actor.name}</h1>
          <p style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Actor / Artist</p>
          {actor.dob && (
            <div className="profile-dob">
              Born: {new Date(actor.dob).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          )}
        </div>
      </div>

      <div className="cast-section">
        <h2 className="section-title">Filmography ({enrichedMovies.length} movies)</h2>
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
                    alt={movie.title} 
                    className="movie-poster" 
                  />
                  <div className="movie-card-overlay">
                    <div className="movie-card-details-btn">
                      View Movie details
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
          <p style={{ color: 'var(--text-muted)', marginTop: '12px' }}>No movies listed for this actor.</p>
        )}
      </div>
    </div>
  );
}
