import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import ActorProfile from '../components/ActorProfile';

describe('ActorProfile Component', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches and renders actor profile', async () => {
    const mockActor = {
      id: 10,
      name: 'Leonardo DiCaprio',
      dob: '1974-11-11',
      movies: [
        { id: 1, title: 'Inception' }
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
      json: async () => mockActor
    });

    render(
      <MemoryRouter initialEntries={['/actor/10']}>
        <Routes>
          <Route path="/actor/:id" element={<ActorProfile movies={mockCachedMovies} />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Loading actor profile.../i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Leonardo DiCaprio')).toBeInTheDocument();
      expect(screen.getByText(/Actor \/ Artist/i)).toBeInTheDocument();
      expect(screen.getByText(/Born: November 11, 1974/i)).toBeInTheDocument();
      expect(screen.getByText('Filmography (1 movies)')).toBeInTheDocument();
      expect(screen.getByText('Inception')).toBeInTheDocument();
      expect(screen.getByText('Christopher Nolan')).toBeInTheDocument();
    });
  });

  it('renders error state on failure', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 404
    });

    render(
      <MemoryRouter initialEntries={['/actor/999']}>
        <Routes>
          <Route path="/actor/:id" element={<ActorProfile movies={[]} />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Error: Failed to fetch actor profile/i)).toBeInTheDocument();
    });
  });
});
