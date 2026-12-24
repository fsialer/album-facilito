'use client';

import { useEffect, useState } from 'react';
import { fetchMyStickers } from '@/lib/api';
import { StickerOverlay } from '@/app/albums/sticker-overlay';

export interface AlbumStickersProps {
  stickers: { id: number; number: number; albumId: number }[];
}

export function AlbumStickers({ stickers }: AlbumStickersProps) {
  const [ownedStickerIds, setOwnedStickerIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [overlaySticker, setOverlaySticker] = useState<number>(0);

  useEffect(() => {
    fetchMyStickers()
      .then((owned) => {
        setOwnedStickerIds(owned.map((sticker) => sticker.id));
      })
      .catch(() => {
        // Not authenticated or no collection yet — treat all stickers as missing.
        setOwnedStickerIds([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const owned = new Set(ownedStickerIds);

  return (
    <section aria-label="Album stickers" className="w-full max-w-3xl">
      <h2 className="text-xl font-semibold text-foreground mb-6">Stickers</h2>
      <ul role="list" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {stickers.map((sticker) => {
          const isOwned = owned.has(sticker.id);
          return (
            <li
              key={sticker.id}
              className={`aspect-square rounded-lg flex items-center justify-center font-medium transition-colors cursor-pointer ${
                isOwned
                  ? 'border-2 border-emerald-500 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                  : 'border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300'
              }`}
              onClick={() => {
                setOverlaySticker(sticker.number);
                setOverlayOpen(true);
              }}
            >
              {sticker.number}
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
        onClose={() => setOverlayOpen(false)}
      />
    </section>
  );
}
