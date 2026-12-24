'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchMyStickers, me, logout, isAuthenticated } from '@/lib/api';

export default function DashboardPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [ownedStickers, setOwnedStickers] = useState<{ id: number; number: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function run() {
      try {
        const { username: paramUsername } = await params;
        if (!mounted) return;

        // Guard: only the authenticated user may view their own dashboard.
        const ok = await isAuthenticated();
        if (!ok) {
          if (mounted) router.push('/login');
          return;
        }

        const user = await me();
        if (!mounted) return;
        // params values may be URL-encoded (e.g. "E2E%20User"); decode before
        // comparing against the canonical user.name from the backend.
        const urlUsername = decodeURIComponent(paramUsername);
        if (user.name !== urlUsername) {
          router.push(`/${user.name}`);
          return;
        }
        setUsername(user.name);
        const owned = await fetchMyStickers();
        if (!mounted) return;
        setOwnedStickers(owned.map((sticker) => ({ id: sticker.id, number: sticker.number })));
      } catch {
        // Failed to load the session or the collection: treat as unauthenticated.
        if (mounted) router.push('/login');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    // `run()` is async, but `useEffect` setup must stay synchronous so it can
    // return the cleanup function. `run()` handles its own errors above and
    // never rejects, so this floating promise is intentional.
    void run();

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- params/router intentionally read once; effect re-runs on remount
  }, []);

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  if (loading) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <p className="text-lg text-zinc-600 dark:text-zinc-400">Loading…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black sm:px-20">
        <div className="flex flex-col items-center gap-6 text-center w-full">
          <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
            Dashboard
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Welcome, {username}!
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            You own {ownedStickers.length} sticker(s).
          </p>

          <section aria-label="Your collection" className="w-full max-w-3xl">
            <h2 className="text-xl font-semibold text-foreground mb-6">Your collection</h2>
            {ownedStickers.length === 0 ? (
              <p className="text-zinc-500 dark:text-zinc-400">
                You don’t own any stickers yet. Complete onboarding to add your first one.
              </p>
            ) : (
              <ul role="list" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {ownedStickers.map((sticker) => (
                  <li
                    key={sticker.id}
                    className="aspect-square rounded-lg border-2 border-emerald-500 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center font-medium text-emerald-700 dark:text-emerald-300"
                  >
                    {sticker.number}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <button
            onClick={handleLogout}
            className="rounded-xl bg-zinc-900 px-6 py-2 text-white font-medium hover:bg-zinc-800 transition-colors dark:bg-white dark:text-black dark:hover:bg-zinc-100"
          >
            Log out
          </button>
        </div>
      </main>
    </div>
  );
}
