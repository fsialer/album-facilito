import { render, screen } from '@testing-library/react';
import { act, Suspense } from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { Footer } from './footer';
import { AuthProvider } from './auth-provider';
import { useRouter } from 'next/navigation';

vi.mock('next/link', () => {
  const Link = ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
  return { default: Link };
});

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({ push: vi.fn(), replace: vi.fn() })),
}));

vi.mock('@/lib/api', () => ({
  isAuthenticated: vi.fn(),
  logout: vi.fn(),
  me: vi.fn(),
}));

import { logout, me } from '@/lib/api';

const mockLogout = vi.mocked(logout);
const mockMe = vi.mocked(me);
const mockUseRouter = vi.mocked(useRouter);

async function renderFooter() {
  await act(async () => {
    render(
      <AuthProvider>
        <Suspense fallback="Loading…">
          <Footer />
        </Suspense>
      </AuthProvider>,
    );
  });
}

describe('Footer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders brand, copyright, and navigation links when not authenticated', async () => {
    mockMe.mockRejectedValue(new Error('not authenticated'));

    await renderFooter();

    expect(screen.getByText('Albumcito Facilito')).toBeInTheDocument();
    expect(
      screen.getByText('© 2026 Albumcito Facilito. All rights reserved.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Popular Stickers' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Log in' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Sign up' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Log out' })).not.toBeInTheDocument();
  });

  it('renders a Log out button when authenticated', async () => {
    mockMe.mockResolvedValue({ id: '1', email: 'user@example.com', name: 'User' });

    await renderFooter();

    expect(screen.getByRole('button', { name: 'Log out' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Log in' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Sign up' })).not.toBeInTheDocument();
  });

  it('logs out and redirects to login when Log out is clicked', async () => {
    const push = vi.fn();
    mockUseRouter.mockReturnValue(
      {
        push,
        replace: vi.fn(),
        back: vi.fn(),
        forward: vi.fn(),
        refresh: vi.fn(),
        prefetch: vi.fn(),
        bfcacheId: 'test',
      } as ReturnType<typeof useRouter>,
    );
    mockMe.mockResolvedValue({ id: '1', email: 'user@example.com', name: 'User' });
    mockLogout.mockResolvedValue({ ok: true });

    await renderFooter();

    await act(async () => {
      await screen.getByRole('button', { name: 'Log out' }).click();
    });

    expect(mockLogout).toHaveBeenCalledTimes(1);
    expect(push).toHaveBeenCalledWith('/login');
  });
});
