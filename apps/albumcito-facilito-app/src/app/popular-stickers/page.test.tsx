import { render, screen } from '@testing-library/react';
import { act, Suspense } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/api', () => ({
  fetchTopStickers: vi.fn(),
  isAuthenticated: vi.fn(() => Promise.resolve(false)),
  me: vi.fn(() => Promise.reject(new Error('not authenticated'))),
}));
vi.mock('next/link', () => {
  const Link = ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
  return { default: Link };
});

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({ push: vi.fn(), replace: vi.fn() })),
  usePathname: vi.fn(() => '/popular-stickers'),
}));

import { fetchTopStickers } from '@/lib/api';
import PopularStickersPage from './page';
import { AuthProvider } from '@/app/components/auth-provider';

const mockFetchTopStickers = vi.mocked(fetchTopStickers);

async function renderPopularStickers() {
  await act(async () => {
    render(
      <AuthProvider>
        <Suspense fallback="Loading…">
          <PopularStickersPage />
        </Suspense>
      </AuthProvider>,
    );
  });
}

describe('Popular Stickers', () => {
  it('renders the heading', async () => {
    mockFetchTopStickers.mockResolvedValue([]);
    await renderPopularStickers();
    expect(screen.getByRole('heading', { level: 1, name: /Popular Stickers/i })).toBeInTheDocument();
  });

  it('describes the collection', async () => {
    mockFetchTopStickers.mockResolvedValue([]);
    await renderPopularStickers();
    expect(screen.getByText(/The most liked stickers/i)).toBeInTheDocument();
  });

  it('shows an empty state when there are no stickers', async () => {
    mockFetchTopStickers.mockResolvedValue([]);
    await renderPopularStickers();
    expect(screen.getByText(/No popular stickers yet/i)).toBeInTheDocument();
  });

  it('renders sticker cards with numbers and like counts', async () => {
    mockFetchTopStickers.mockResolvedValue([
      { id: 1, number: 42, albumId: 1, likeCount: 24 },
      { id: 2, number: 17, albumId: 1, likeCount: 19 },
    ]);
    await renderPopularStickers();
    expect(screen.getByText(/#042/i)).toBeInTheDocument();
    expect(screen.getByText(/24 likes/i)).toBeInTheDocument();
    expect(screen.getByText(/#017/i)).toBeInTheDocument();
    expect(screen.getByText(/19 likes/i)).toBeInTheDocument();
  });

  it('links back to the home page', async () => {
    mockFetchTopStickers.mockResolvedValue([]);
    await renderPopularStickers();
    expect(screen.getByRole('link', { name: /back to home/i })).toBeInTheDocument();
  });
});
