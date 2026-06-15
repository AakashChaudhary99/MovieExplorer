import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import { BACKEND_URL } from '../config';

export default function MovieDetails() {
  const { id: movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${BACKEND_URL}/movies/${movieId}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch movie details');
        }
        return res.json();
      })
      .then(data => {
        setMovie(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [movieId]);

  if (loading) {
    return (
      <div className="app-container">
        <div className="loader-container">
          <div className="loader-spinner"></div>
          <p>Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (error || !movie) {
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
          <p>Error: {error || 'Movie not found'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Link 
        to="/" 
        className="back-btn"
        style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
      >
        <ArrowLeft size={16} /> Back to Movies
      </Link>

      <div className="movie-detail-hero">
        <ImageWithFallback 
          src={movie.image ? `${BACKEND_URL}/uploads/${movie.image}` : null} 
          alt={movie.title} 
          className="movie-detail-backdrop" 
        />
        
        <div className="movie-detail-poster">
          <ImageWithFallback 
            src={movie.image ? `${BACKEND_URL}/uploads/${movie.image}` : null} 
            alt={movie.title} 
          />
        </div>

        <div className="movie-detail-info">
          <h1 className="movie-detail-title">{movie.title}</h1>
          
          <div className="movie-detail-meta">
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={16} />
              {movie.release_year}
            </span>
            <span>•</span>
            <div className="badge-list">
              {movie.genre && movie.genre.map((g, idx) => (
                <span key={idx} className="genre-badge">{g.name}</span>
              ))}
            </div>
          </div>

          <div className="detail-row">
            <span className="detail-label">Director:</span>
            {movie.director_id ? (
              <Link 
                to={`/director/${movie.director_id}`}
                className="detail-value-link"
                style={{ textDecoration: 'none' }}
              >
                {movie.director_name}
              </Link>
            ) : (
              <span className="detail-value">{movie.director_name}</span>
            )}
          </div>
          
          <div className="detail-row" style={{ marginTop: '16px' }}>
            <span className="detail-label">Description:</span>
            <span style={{ color: 'var(--text-muted)' }}>
              A magnificent cinematic production directed by {movie.director_name}, originally released in the year {movie.release_year}.
            </span>
          </div>
        </div>
      </div>


      <div className="cast-section">
        <h2 className="section-title">Cast</h2>
        {movie.actors && movie.actors.length > 0 ? (
          <div className="actors-list-grid">
            {movie.actors.map((actor) => (
              <Link 
                key={actor.id} 
                className="actor-card"
                to={`/actor/${actor.id}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="actor-avatar">
                  {actor.name.charAt(0)}
                </div>
                <div className="actor-name">{actor.name}</div>
                <div className="actor-role">Actor</div>
              </Link>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)', marginTop: '12px' }}>No cast information available.</p>
        )}
      </div>
    </div>
  );
}
