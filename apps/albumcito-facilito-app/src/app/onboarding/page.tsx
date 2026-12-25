'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { addStickerToCollection, fetchAlbumStickers, me } from '@/lib/api';
import { useAuth } from '@/app/components/auth-provider';
import { check_circle as CheckCircle } from '@/icons';

/** The default starter album used during onboarding. */
const STARTER_ALBUM_ID = 1;

export default function OnboardingPage() {
  const router = useRouter();
  const { refreshUser, refreshStickers } = useAuth();
  const [stickers, setStickers] = useState<{ id: number; number: number }[]>([]);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [addedStickerNumber, setAddedStickerNumber] = useState<number | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (added) return;
    fetchAlbumStickers(STARTER_ALBUM_ID)
      .then((albumStickers) =>
        setStickers(albumStickers.map((sticker) => ({ id: sticker.id, number: sticker.number }))),
      )
      .catch(() => setStickers([]));
  }, [added]);

  async function handleAddSticker(stickerId: number) {
    setError('');
    setLoading(true);
    try {
      const sticker = stickers.find((s) => s.id === stickerId);
      setAddedStickerNumber(sticker?.number ?? null);
      await addStickerToCollection(stickerId);
      setAdded(true);
      const user = await me();
      // Sync the AuthProvider so the dashboard recognizes the authenticated
      // session and renders the freshly added sticker in the collection.
      await refreshUser();
      await refreshStickers();
      router.push(`/${user.name}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not add sticker. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white antialiased selection:bg-primary selection:text-white dark:selection:bg-white dark:selection:text-primary">
      <header className="w-full bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-display text-xl font-extrabold tracking-tight text-primary dark:text-white flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-primary dark:bg-white text-white dark:text-primary flex items-center justify-center text-xs font-bold">
              AF
            </span>
            <span>Albumcito Facilito</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white transition-colors duration-200 active:scale-95"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </Link>
        </div>
      </header>
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {!added ? (
          <>
            <div className="text-center max-w-xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-4 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-primary dark:bg-white"></span>
                <span>Step 1 of 1 · Starter Pack</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-primary dark:text-white mb-3">
                Pick your first sticker
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400">
                Choose one sticker to start your collection.
              </p>
            </div>

            {error && (
              <div className="max-w-md mx-auto mb-6 p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm font-medium text-red-600 dark:text-red-400">
                  <span className="material-symbols-outlined text-lg">error</span>
                  <span>{error}</span>
                </div>
                <button
                  aria-label="Dismiss error"
                  className="text-red-500 hover:text-red-700 dark:hover:text-red-300 p-1 rounded-lg transition-colors"
                  onClick={() => setError('')}
                >
                  <span className="material-symbols-outlined text-base">close</span>
                </button>
              </div>
            )}

            {loading && (
              <div className="max-w-md mx-auto my-12 py-12 px-6 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center shadow-sm">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 text-primary dark:text-white mb-4">
                  <span className="material-symbols-outlined text-2xl animate-spin">progress_activity</span>
                </div>
                <p className="text-sm font-semibold text-primary dark:text-white">Adding sticker to your album…</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">Just a moment</p>
              </div>
            )}

            {!loading && (
              <section aria-label="Starter stickers" className="w-full">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
                  {stickers.map((sticker) => (
                    <button
                      key={sticker.id}
                      type="button"
                      aria-label={`Select sticker #${sticker.number}`}
                      onClick={() => handleAddSticker(sticker.id)}
                      className="group relative aspect-square rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-primary dark:hover:border-white hover:scale-[1.03] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-white focus:ring-offset-2 dark:focus-ring-offset-background-dark active:scale-95 transition-all duration-200 flex flex-col items-center justify-center p-3 cursor-pointer"
                    >
                      <span className="absolute top-2.5 left-2.5 text-[11px] font-bold tracking-tight text-neutral-400 dark:text-neutral-500 group-hover:text-primary dark:group-hover:text-white transition-colors">
                        #{sticker.number.toString().padStart(3, '0')}
                      </span>
                      <div className="w-12 h-12 rounded-lg bg-neutral-100 dark:bg-neutral-800 group-hover:bg-primary group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-primary text-neutral-700 dark:text-neutral-300 flex items-center justify-center transition-colors duration-200">
                        <span className="material-symbols-outlined text-2xl">star</span>
                      </div>
                      <span className="mt-2.5 text-xs font-semibold text-neutral-600 dark:text-neutral-400 group-hover:text-primary dark:group-hover:text-white transition-colors">
                        Sticker #{sticker.number}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <div className="max-w-md mx-auto my-8 p-8 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-primary dark:bg-white text-white dark:text-primary flex items-center justify-center mx-auto mb-5 shadow-sm">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-xs font-bold text-primary dark:text-white mb-3">
              <span>#{(addedStickerNumber?.toString().padStart(3, '0') ?? '001')}</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-primary dark:text-white mb-2">
              Sticker added!
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mb-6">
              Heading to your dashboard…
            </p>
            <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden mb-6">
              <div className="h-full bg-primary dark:bg-white rounded-full transition-all duration-1000 ease-out" style={{ width: '100%' }}></div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
