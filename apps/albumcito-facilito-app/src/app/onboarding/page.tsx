'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { addStickerToCollection, fetchAlbumStickers, me } from '@/lib/api';

/** The default starter album used during onboarding. */
const STARTER_ALBUM_ID = 1;

export default function OnboardingPage() {
  const router = useRouter();
  const [stickers, setStickers] = useState<{ id: number; number: number }[]>([]);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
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
      await addStickerToCollection(stickerId);
      setAdded(true);
      const user = await me();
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
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-start py-32 px-16 bg-white dark:bg-black sm:items-start sm:px-20">
        {!added ? (
          <>
            <div className="flex flex-col items-start gap-2 mb-8 w-full">
              <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
                Pick your first sticker
              </h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-400">
                Choose one sticker to start your collection.
              </p>
            </div>

            {error && (
              <p className="mb-6 text-sm text-red-600 dark:text-red-400">{error}</p>
            )}

            <section aria-label="Starter album stickers" className="w-full max-w-3xl">
              <h2 className="text-xl font-semibold text-foreground mb-6">Stickers</h2>
              <ul
                role="list"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
              >
                {stickers.map((sticker) => (
                  <li
                    key={sticker.id}
                    className="aspect-square rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
                    onClick={() => handleAddSticker(sticker.id)}
                  >
                    <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                      {sticker.number}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {loading && <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">Adding…</p>}
          </>
        ) : (
          <div className="flex flex-col items-center gap-6 text-center w-full">
            <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">Sticker added!</h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              Your first sticker is now part of your collection.
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Heading to your dashboard…</p>
          </div>
        )}
      </main>
    </div>
  );
}
