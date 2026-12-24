'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TopMenu } from '@/app/components/top-menu';
import { fetchMyStickers, me, logout, isAuthenticated } from '@/lib/api';
import { favorite as Favorite, logout as LogoutIcon, check_circle as CheckCircle } from '@/icons';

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

        const ok = await isAuthenticated();
        if (!ok) {
          if (mounted) router.push('/login');
          return;
        }

        const user = await me();
        if (!mounted) return;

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
        if (mounted) router.push('/login');
      } finally {
        if (mounted) setLoading(false);
      }
    }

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
      <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-background-light font-display antialiased">
        <TopMenu />
        <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-10">
          <section className="space-y-4">
            <h2 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">Loading state</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-800/60 p-4 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-5 w-12 rounded bg-neutral-200 dark:bg-neutral-700"></div>
                    <div className="h-5 w-5 rounded-full bg-neutral-200 dark:bg-neutral-700"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 w-28 rounded bg-neutral-200 dark:bg-neutral-700"></div>
                    <div className="h-3 w-20 rounded bg-neutral-200 dark:bg-neutral-700"></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-background-light font-display antialiased transition-colors duration-200">
      <TopMenu />
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-primary dark:text-background-light">
              Dashboard
            </h1>
            <p className="mt-1.5 text-base text-neutral-600 dark:text-neutral-400">
              Welcome, {username}!
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white dark:bg-neutral-800 shadow-sm border border-neutral-200/70 dark:border-neutral-700/70 self-start sm:self-auto">
            <CheckCircle className="text-[18px] text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm font-semibold text-primary dark:text-background-light">
              You own {ownedStickers.length} sticker{ownedStickers.length !== 1 ? 's' : ''}
            </span>
          </div>
        </section>
        <section aria-label="Your collection" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight text-primary dark:text-background-light">
              Your collection
            </h2>
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {ownedStickers.length} collected
            </span>
          </div>
          {ownedStickers.length === 0 ? (
            <section
              aria-label="Empty collection state"
              className="rounded-lg border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800/50 p-8 text-center space-y-3"
            >
              <div className="mx-auto w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400">
                <span className="material-symbols-outlined text-[22px]">style</span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">
                You don&apos;t own any stickers yet. Complete onboarding to add your first one.
              </p>
            </section>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {ownedStickers.map((sticker) => (
                <article
                  key={sticker.id}
                  className="group rounded-lg border border-emerald-500 bg-emerald-100 dark:bg-emerald-900 p-4 flex flex-col justify-between gap-3 transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-emerald-200/80 dark:bg-emerald-800 text-emerald-900 dark:text-emerald-100">
                      #{sticker.number.toString().padStart(3, '0')}
                    </span>
                    <Favorite className="w-6 h-6 text-emerald-700 dark:text-emerald-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-emerald-950 dark:text-emerald-50 text-base">
                      Sticker #{sticker.number}
                    </h3>
                    <p className="text-xs text-emerald-800 dark:text-emerald-200 mt-0.5">
                      Collected
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex justify-end">
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-background-light dark:bg-background-light dark:text-primary hover:opacity-90 transition-opacity active:scale-95"
          >
            <LogoutIcon className="text-[18px] w-[18px] h-[18px]" />
            <span>Log out</span>
          </button>
        </div>
      </main>
    </div>
  );
}
