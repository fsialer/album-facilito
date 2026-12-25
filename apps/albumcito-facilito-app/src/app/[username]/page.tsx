'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/components/auth-provider';
import { favorite as Favorite, logout as LogoutIcon } from '@/icons';
import { OwnedMissingBadge } from '@/app/components/owned-missing-badge';
import { EmptyState } from '@/app/components/empty-state';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout, stickers, loading, stickersLoading } = useAuth();

  // Redirect to login when the session is resolved and the user is not
  // authenticated. router.push must not run during render (side effects during
  // render are disallowed), so the navigation is triggered in an effect.
  useEffect(() => {
    if (!loading && !stickersLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [router, loading, stickersLoading, isAuthenticated]);

  if (loading || stickersLoading) {
    return (
      <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-background-light font-display antialiased">
        <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-10">
          <section className="space-y-4">
            <h2 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
              Loading state
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-800/60 p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-5 w-12 rounded bg-neutral-200 dark:bg-neutral-700" />
                    <div className="h-5 w-5 rounded-full bg-neutral-200 dark:bg-neutral-700" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 w-28 rounded bg-neutral-200 dark:bg-neutral-700" />
                    <div className="h-3 w-20 rounded bg-neutral-200 dark:bg-neutral-700" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    );
  }

  // Not authenticated — redirect to login (triggered in the effect above).
  if (!isAuthenticated) {
    return null;
  }

  const username = user?.name ?? '';
  const ownedStickers = stickers.map((sticker) => ({ id: sticker.id, number: sticker.number }));

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-background-light font-display antialiased transition-colors duration-200">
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
            <span className="text-[18px] text-primary dark:text-background-light">
              {ownedStickers.length} sticker{ownedStickers.length !== 1 ? 's' : ''} collected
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
            <EmptyState
              icon={<span className="material-symbols-outlined text-[22px]">style</span>}
              title="No stickers yet"
              description="You don&apos;t own any stickers yet. Complete onboarding to add your first one."
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {ownedStickers.map((sticker) => (
                <article
                  key={sticker.id}
                  className="group rounded-lg border border-teal-300 dark:border-teal-700/60 bg-teal-50 dark:bg-teal-950/60 p-4 flex flex-col justify-between gap-3 transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between">
                    <OwnedMissingBadge owned />
                    <Favorite className="w-6 h-6 text-teal-500 dark:text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-teal-900 dark:text-teal-200 text-base">
                      Sticker #{sticker.number}
                    </h3>
                    <p className="text-xs text-teal-700 dark:text-teal-300 mt-0.5">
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
