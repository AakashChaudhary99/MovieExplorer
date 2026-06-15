import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import MovieDetails from '../components/MovieDetails';

describe('MovieDetails Component', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches and renders movie details correctly', async () => {
    const mockMovie = {
      id: 1,
      title: 'Inception',
      release_year: 2010,
      director_id: 5,
      director_name: 'Christopher Nolan',
      image: 'inception.jpg',
      genre: [{ name: 'Sci-Fi' }, { name: 'Action' }],
      actors: [
        { id: 10, name: 'Leonardo DiCaprio' },
        { id: 11, name: 'Joseph Gordon-Levitt' }
      ]
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockMovie
    });

    render(
      <MemoryRouter initialEntries={['/movie/1']}>
        <Routes>
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Loading movie details.../i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Inception')).toBeInTheDocument();
      expect(screen.getByText('2010')).toBeInTheDocument();
      expect(screen.getByText('Christopher Nolan')).toBeInTheDocument();
      expect(screen.getByText('Leonardo DiCaprio')).toBeInTheDocument();
      expect(screen.getByText('Joseph Gordon-Levitt')).toBeInTheDocument();
    });
  });

  it('renders error message on fetch failure', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 404
    });

    render(
      <MemoryRouter initialEntries={['/movie/999']}>
        <Routes>
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Error: Failed to fetch movie details/i)).toBeInTheDocument();
    });
  });
});
