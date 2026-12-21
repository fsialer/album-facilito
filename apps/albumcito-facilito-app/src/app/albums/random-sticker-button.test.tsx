import { render, screen, fireEvent } from '@testing-library/react';
import { act } from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { RandomStickerButton } from './random-sticker-button';

vi.mock('@/lib/api', () => ({
  fetchRandomSticker: vi.fn(),
}));

import { fetchRandomSticker } from '@/lib/api';

const mockedFetchRandomSticker = fetchRandomSticker as ReturnType<typeof vi.fn>;

beforeEach(() => {
  mockedFetchRandomSticker.mockReset();
});

async function renderButton() {
  await act(async () => {
    render(<RandomStickerButton />);
  });
}

describe('RandomStickerButton', () => {
  it('renders the get a random sticker button', async () => {
    await renderButton();
    expect(screen.getByRole('button', { name: /get a random sticker/i })).toBeInTheDocument();
  });

  it('shows a loading state while fetching', async () => {
    mockedFetchRandomSticker.mockReturnValue(
      new Promise(() => {}), // never resolves
    );
    await renderButton();
    fireEvent.click(screen.getByRole('button', { name: /get a random sticker/i }));
    expect(screen.getByText(/Getting random sticker/i)).toBeInTheDocument();
  });

  it('displays the random sticker number and album after fetching', async () => {
    mockedFetchRandomSticker.mockResolvedValue({
      id: 7,
      albumId: 2,
      number: 3,
      imageUrl: '/stickers/album-2/3.png',
      likeCount: 0,
    });
    await renderButton();
    fireEvent.click(screen.getByRole('button', { name: /get a random sticker/i }));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    expect(screen.getByText(/Sticker #3/i)).toBeInTheDocument();
    expect(screen.getByText(/Album 2/i)).toBeInTheDocument();
  });

  it('shows a message when no stickers are available', async () => {
    mockedFetchRandomSticker.mockResolvedValue({ message: 'No stickers available' });
    await renderButton();
    fireEvent.click(screen.getByRole('button', { name: /get a random sticker/i }));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    expect(screen.getByText(/No stickers available yet/i)).toBeInTheDocument();
  });
});
