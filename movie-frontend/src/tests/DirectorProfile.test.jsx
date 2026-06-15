import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import DirectorProfile from '../components/DirectorProfile';

describe('DirectorProfile Component', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches and renders director profile with movies list', async () => {
    const mockDirector = {
      id: 5,
      name: 'Christopher Nolan',
      movies: [
        { id: 1, name: 'Inception' }
      ]
    };

    const mockCachedMovies = [
      {
        id: 1,
        title: 'Inception',
        release_year: 2010,
        director_name: 'Christopher Nolan',
        image: 'inception.jpg'
      }
    ];

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockDirector
    });

    render(
      <MemoryRouter initialEntries={['/director/5']}>
        <Routes>
          <Route path="/director/:id" element={<DirectorProfile movies={mockCachedMovies} />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Loading director profile.../i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getAllByText('Christopher Nolan')[0]).toBeInTheDocument();
      expect(screen.getByText(/Director \/ Filmmaker/i)).toBeInTheDocument();
      expect(screen.getByText(/Renowned filmmaker behind 1 major feature film/i)).toBeInTheDocument();
      expect(screen.getByText('Directed Movies')).toBeInTheDocument();
      expect(screen.getByText('Inception')).toBeInTheDocument();
    });
  });

  it('renders error state on failure', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 404
    });

    render(
      <MemoryRouter initialEntries={['/director/999']}>
        <Routes>
          <Route path="/director/:id" element={<DirectorProfile movies={[]} />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Error: Failed to fetch director details/i)).toBeInTheDocument();
    });
  });
});
