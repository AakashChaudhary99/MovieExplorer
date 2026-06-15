import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import App from '../App';

describe('App Component', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders loading state initially', async () => {
    fetch.mockReturnValue(new Promise(() => {}));
    
    render(<App />);
    expect(screen.getByText(/sit tight, getting all the movies/i)).toBeInTheDocument();
  });

  it('renders error state when fetch fails', async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 500
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/Unable to Connect to Backend/i)).toBeInTheDocument();
    });
  });

  it('renders movies list when fetch succeeds', async () => {
    const mockMovies = [
      {
        id: 1,
        title: 'Oppenheimer',
        release_year: 2023,
        director_name: 'Christopher Nolan',
        image: 'oppenheimer.jpg'
      },
      {
        id: 2,
        title: 'Interstellar',
        release_year: 2014,
        director_name: 'Christopher Nolan',
        image: 'interstellar.jpg'
      }
    ];

    fetch.mockImplementation((url) => {
      if (url.includes('/genres')) {
        return Promise.resolve({
          ok: true,
          json: async () => ['Action', 'Drama', 'Sci-Fi']
        });
      }
      return Promise.resolve({
        ok: true,
        json: async () => mockMovies
      });
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getAllByText('Oppenheimer')[0]).toBeInTheDocument();
      expect(screen.getByText('Interstellar')).toBeInTheDocument();
      expect(screen.getByText('Dir. Christopher Nolan')).toBeInTheDocument();
    });
  });
});
