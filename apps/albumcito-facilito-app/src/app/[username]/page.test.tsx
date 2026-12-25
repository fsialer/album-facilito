'use client';

import { render, screen, waitFor, act } from '@testing-library/react';
import { Suspense, useEffect, useRef } from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import DashboardPage from './page';
import { AuthProvider, useAuth } from '@/app/components/auth-provider';

const push = vi.fn();
const replace = vi.fn();

vi.mock('@/lib/api', () => ({
  fetchMyStickers: vi.fn(),
  me: vi.fn(),
  logout: vi.fn(() => Promise.resolve({ ok: true })),
}));

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({ push, replace })),
  usePathname: vi.fn(() => '/'),
}));

import { fetchMyStickers, me, logout as apiLogout } from '@/lib/api';
import { useRouter } from 'next/navigation';

const mockedUseRouter = useRouter as ReturnType<typeof vi.fn>;

interface TestUser { id: string; email: string; name: string; }
interface TestSticker { id: number; albumId: number; number: number; }

const sticker: TestSticker = { id: 1, albumId: 1, number: 5 };

// Resets the AuthProvider's module-level session cache (cachedUser /
// cachedStickers / stickersPromise / userPromise) so every test starts from a
// clean session. These fields are not exported, so we drive them through the
// context: mount an AuthProvider, run logout (which clears the cache), and
// sequence logout's continuation to run last so a concurrent init effect
// cannot re-populate the cache afterwards.
async function resetAuth() {
  let resolveLogout: (value: { ok: boolean }) => void = () => {};
  const logoutPromise = new Promise<{ ok: boolean }>((res) => {
    resolveLogout = res;
  });
  vi.mocked(apiLogout).mockImplementation(() => logoutPromise);

  function ForceLogout() {
    const { logout } = useAuth();
    // `logout` is a new closure on every render. Keep the latest reference in a
    // ref so the mount effect below can invoke it once with an empty dependency
    // array (no exhaustive-deps warning, no infinite re-render loop).
    const logoutRef = useRef(logout);
    useEffect(() => {
      logoutRef.current = logout;
    });
    useEffect(() => {
      void logoutRef.current();
    }, []);
    return null;
  }

  const { unmount } = render(
    <AuthProvider>
      <ForceLogout />
    </AuthProvider>,
  );
  await act(async () => {});          // let the init effect run
  resolveLogout({ ok: true });        // logout continuation -> cache = null
  await act(async () => {});
  unmount();
}

async function renderDashboard() {
  await act(async () => {
    render(
      <AuthProvider>
        <Suspense fallback="Loading…">
          <DashboardPage />
        </Suspense>
      </AuthProvider>,
    );
  });
}

describe('Dashboard', () => {
  beforeEach(async () => {
    push.mockReset();
    replace.mockReset();
    await resetAuth();
    vi.mocked(me).mockRejectedValue(new Error('not authenticated'));
    vi.mocked(fetchMyStickers).mockResolvedValue([]);
    mockedUseRouter.mockClear();
  });

  it('redirects to login when the user is not authenticated', async () => {
    await renderDashboard();

    await waitFor(() => expect(push).toHaveBeenCalledWith('/login'));
    expect(screen.queryByText(/Dashboard/i)).not.toBeInTheDocument();
  });

  it('renders the collection when authenticated with owned stickers', async () => {
    vi.mocked(me).mockResolvedValue({ id: '1', email: 'cody@example.com', name: 'Cody' });
    vi.mocked(fetchMyStickers).mockResolvedValue([sticker]);

    await renderDashboard();

    await waitFor(() => expect(screen.getByText(/Dashboard/i)).toBeInTheDocument());
    await waitFor(() => expect(screen.getByText(/Sticker #5/i)).toBeInTheDocument());
    expect(screen.getByText('Owned')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /log out/i })).toBeInTheDocument();
  });

  it('renders the empty state when authenticated with no stickers', async () => {
    vi.mocked(me).mockResolvedValue({ id: '1', email: 'cody@example.com', name: 'Cody' });
    vi.mocked(fetchMyStickers).mockResolvedValue([]);

    await renderDashboard();

    await waitFor(() => expect(screen.getByText(/Dashboard/i)).toBeInTheDocument());
    expect(screen.getByText(/No stickers yet/i)).toBeInTheDocument();
  });

  it('renders a loading skeleton while the session and stickers resolve', async () => {
    let resolveMe: (value: TestUser) => void = () => {};
    let resolveStickers: (value: TestSticker[]) => void = () => {};
    const mePromise = new Promise<TestUser>((res) => {
      resolveMe = res;
    });
    const stickersPromise = new Promise<TestSticker[]>((res) => {
      resolveStickers = res;
    });
    vi.mocked(me).mockImplementation(() => mePromise);
    vi.mocked(fetchMyStickers).mockImplementation(() => stickersPromise);

    render(
      <AuthProvider>
        <Suspense fallback="Loading…">
          <DashboardPage />
        </Suspense>
      </AuthProvider>,
    );
    // Before the session resolves, the loading skeleton must be shown.
    expect(screen.getByText(/Loading state/i)).toBeInTheDocument();

    resolveMe({ id: '1', email: 'cody@example.com', name: 'Cody' });
    resolveStickers([sticker]);
    await act(async () => {
      await mePromise;
      await stickersPromise;
    });

    await waitFor(() => expect(screen.getByText(/Sticker #5/i)).toBeInTheDocument());
  });
});
