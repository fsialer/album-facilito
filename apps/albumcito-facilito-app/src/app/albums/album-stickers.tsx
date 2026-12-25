'use client';

import { useState } from 'react';
import { StickerCard } from '@/app/components/sticker-card';
import { StickerSkeleton } from '@/app/components/sticker-skeleton';
import { ErrorState } from '@/app/components/error-state';
import { StickerOverlay } from '@/app/albums/sticker-overlay';
import { fetchMyStickers } from '@/lib/api';

export interface AlbumStickersProps {
  stickers: { id: number; number: number; albumId: number }[];
  ownedStickerIds: number[];
  loading?: boolean;
}

const SKELETON_COUNT = 6;

export function AlbumStickers({ stickers, ownedStickerIds, loading = false }: AlbumStickersProps) {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [overlaySticker, setOverlaySticker] = useState<number>(0);
  const [overlayStickerId, setOverlayStickerId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const owned = new Set(ownedStickerIds);
  const collected = stickers.filter((sticker) => owned.has(sticker.id)).length;

  const openOverlay = (sticker: { id: number; number: number; albumId: number }) => {
    setOverlaySticker(sticker.number);
    setOverlayStickerId(sticker.id);
    setOverlayOpen(true);
  };

  const handleRetry = async () => {
    setError(null);
    try {
      await fetchMyStickers();
    } catch {
      setError('No se pudieron cargar los stickers. Intenta de nuevo.');
    }
  };

  if (error) {
    return (
      <section aria-label="Album stickers" className="w-full max-w-3xl">
        <ErrorState message={error} onRetry={handleRetry} />
      </section>
    );
  }

  return (
    <section aria-label="Album stickers" className="w-full max-w-3xl">
      <div className="mb-4 text-sm font-medium text-neutral-600 dark:text-neutral-400">
        {collected} of {stickers.length} collected
      </div>
      <ul role="list" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4" id="stickers-grid">
        {loading
          ? Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <li key={`skeleton-${index}`}>
                <StickerSkeleton />
              </li>
            ))
          : stickers.map((sticker) => {
              const isOwned = owned.has(sticker.id);
              return (
                <li key={sticker.id} onClick={() => openOverlay(sticker)} className="cursor-pointer">
                  <StickerCard
                    sticker={sticker}
                    owned={isOwned}
                    likeCount={0}
                  />
                </li>
              );
            })}
      </ul>
      {loading && (
        <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">Loading your collection…</p>
      )}
      <StickerOverlay
        open={overlayOpen}
        stickerNumber={overlaySticker}
        isOwned={overlayStickerId != null && owned.has(overlayStickerId)}
        onClose={() => setOverlayOpen(false)}
      />
    </section>
  );
}
