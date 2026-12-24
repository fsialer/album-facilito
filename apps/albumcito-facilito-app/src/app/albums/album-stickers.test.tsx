import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { AlbumStickers } from './album-stickers';

vi.mock('@/lib/api', () => ({
  fetchMyStickers: vi.fn(),
}));

import { fetchMyStickers } from '@/lib/api';

const stickers = [
  { id: 1, albumId: 1, number: 1 },
  { id: 2, albumId: 1, number: 6 },
];

beforeEach(() => {
  vi.mocked(fetchMyStickers).mockReset().mockResolvedValue([]);
});

describe('AlbumStickers', () => {
  it('renders a sticker per sticker with its number once the collection loads', async () => {
    vi.mocked(fetchMyStickers).mockResolvedValue([]);
    render(<AlbumStickers stickers={stickers} />);
    await waitFor(() => expect(screen.getByText('1')).toBeInTheDocument());
    expect(screen.getByText('6')).toBeInTheDocument();
  });

  it('renders skeleton cards while the collection is loading', () => {
    render(<AlbumStickers stickers={stickers} />);
    expect(screen.getByText('Loading your collection…')).toBeInTheDocument();
    const grid = screen.getByRole('list');
    expect(grid.querySelectorAll('.animate-pulse')).toHaveLength(6);
  });

  it('marks owned stickers and shows missing ones', async () => {
    vi.mocked(fetchMyStickers).mockResolvedValue([{ id: 1, albumId: 1, number: 1 }]);
    render(<AlbumStickers stickers={stickers} />);
    await waitFor(() => expect(screen.getByText('Owned')).toBeInTheDocument());
    expect(screen.getByText('Missing')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText('1 of 2 collected')).toBeInTheDocument());
  });
});
