import { render, screen } from '@testing-library/react';
import { act, Suspense } from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import Home from './page';
import { AuthProvider } from '@/app/components/auth-provider';

vi.mock('@/lib/api', () => ({
  fetchAlbums: vi.fn(),
  fetchTopStickers: vi.fn(() => Promise.resolve([])),
  fetchRandomSticker: vi.fn(() => Promise.resolve({ id: 1, albumId: 1, number: 1 })),
  fetchLikedAlbums: vi.fn(() => Promise.resolve([])),
  isAuthenticated: vi.fn(() => Promise.resolve(false)),
  me: vi.fn(() => Promise.reject(new Error('not authenticated'))),
}));

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({ push: vi.fn(), replace: vi.fn() })),
  usePathname: vi.fn(() => '/'),
}));

import { fetchAlbums } from '@/lib/api';

const mockedFetchAlbums = fetchAlbums as ReturnType<typeof vi.fn>;

beforeEach(() => {
  mockedFetchAlbums.mockReset();
});

async function renderHome() {
  await act(async () => {
    render(
      <AuthProvider>
        <Suspense fallback="Loading…">
          <Home />
        </Suspense>
      </AuthProvider>,
    );
  });
}

describe('Home', () => {
  it('renders the heading', async () => {
    mockedFetchAlbums.mockResolvedValue([]);
    await renderHome();
    expect(screen.getByText(/Cody’s Sticker Albums/i)).toBeInTheDocument();
  });

  it('lists the available albums', async () => {
    mockedFetchAlbums.mockResolvedValue([
      { id: 1, title: 'Álbum de Cody: Aventuras' },
      { id: 2, title: 'Álbum de Cody: Viajes' },
      { id: 3, title: 'Álbum de Cody: Deportes' },
    ]);
    await renderHome();
    expect(screen.getByText(/Álbum de Cody: Aventuras/i)).toBeInTheDocument();
    expect(screen.getByText(/Álbum de Cody: Viajes/i)).toBeInTheDocument();
    expect(screen.getByText(/Álbum de Cody: Deportes/i)).toBeInTheDocument();
  });

  it('links each album to its detail page', async () => {
    mockedFetchAlbums.mockResolvedValue([
      { id: 1, title: 'Álbum de Cody: Aventuras' },
    ]);
    await renderHome();
    expect(screen.getByRole('link', { name: /Álbum de Cody: Aventuras/i })).toBeInTheDocument();
  });
});
