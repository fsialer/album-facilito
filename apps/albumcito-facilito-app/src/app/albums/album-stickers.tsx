'use client';

import { useEffect, useState } from 'react';
import { fetchMyStickers } from '@/lib/api';
import { StickerOverlay } from '@/app/albums/sticker-overlay';
import { ShareButton } from '@/app/albums/share-button';
import { check_circle as CheckCircle, lock as Lock } from '@/icons';

export interface AlbumStickersProps {
  stickers: { id: number; number: number; albumId: number }[];
}

const SKELETON_COUNT = 6;

export function AlbumStickers({ stickers }: AlbumStickersProps) {
  const [ownedStickerIds, setOwnedStickerIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [overlaySticker, setOverlaySticker] = useState<number>(0);
  const [overlayStickerId, setOverlayStickerId] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchMyStickers()
      .then((owned) => {
        if (!mounted) return;
        setOwnedStickerIds(owned.map((sticker) => sticker.id));
      })
      .catch(() => {
        // Not authenticated or no collection yet — treat all stickers as missing.
        if (!mounted) return;
        setOwnedStickerIds([]);
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const owned = new Set(ownedStickerIds);
  const collected = stickers.filter((sticker) => owned.has(sticker.id)).length;

  const openOverlay = (sticker: { id: number; number: number; albumId: number }) => {
    setOverlaySticker(sticker.number);
    setOverlayStickerId(sticker.id);
    setOverlayOpen(true);
  };

  return (
    <section aria-label="Album stickers" className="w-full max-w-3xl">
      <ul role="list" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4" id="stickers-grid">
        {loading
          ? Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <li key={`skeleton-${index}`} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60 p-3.5 shadow-2xl animate-pulse">
                <div className="flex items-center justify-between mb-3">
                  <div className="h-4 w-10 rounded bg-zinc-200 dark:bg-zinc-800" />
                  <div className="h-6 w-6 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                </div>
                <div className="aspect-square rounded-lg bg-zinc-200 dark:bg-zinc-800 mb-3" />
                <div className="h-5 w-16 rounded-full bg-zinc-200 dark:bg-zinc-800" />
              </li>
            ))
          : stickers.map((sticker) => {
              const isOwned = owned.has(sticker.id);
              const number = String(sticker.number).padStart(3, '0');
              return (
                <li
                  key={sticker.id}
                  className={`group relative rounded-lg border p-3.5 shadow-2xl transition-all duration-200 hover:-translate-y-1 ${
                    isOwned
                      ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-300 dark:border-teal-700/60 text-teal-900 dark:text-teal-300'
                      : 'bg-zinc-100 dark:bg-zinc-900/60 border-zinc-300 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 opacity-75 hover:opacity-90'
                  }`}
                  onClick={() => openOverlay(sticker)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold tracking-wider">#{number}</span>
                    
                  </div>
                  <div className="aspect-square rounded-lg flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-[1.02]">
                    {isOwned ? (
                      <CheckCircle className="text-teal-700 dark:text-teal-300 w-8 h-8" />
                    ) : (
                      <Lock className="text-zinc-400 dark:text-zinc-500 w-6 h-6" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        isOwned
                          ? 'bg-teal-100 dark:bg-teal-900/80 border border-teal-200/80 dark:border-teal-800/60 text-teal-900 dark:text-teal-200'
                          : 'bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {isOwned ? 'Owned' : 'Missing'}
                    </span>
                    <span className="text-2xl font-extrabold tracking-tight">{sticker.number}</span>
                  </div>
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
