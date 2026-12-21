'use client';

import { useState } from 'react';
import { fetchRandomSticker } from '@/lib/api';

interface RandomStickerButtonProps {
  sticker?: { id: number; number: number; albumId: number };
}

export function RandomStickerButton({ sticker }: RandomStickerButtonProps) {
  const [randomSticker, setRandomSticker] = useState<{
    id: number;
    number: number;
    albumId: number;
  } | null>(sticker ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [noStickers, setNoStickers] = useState(false);

  async function handleGetRandomSticker() {
    setLoading(true);
    setError(false);
    setNoStickers(false);
    try {
      const fetched = await fetchRandomSticker();
      if (!fetched || typeof fetched.id !== 'number') {
        setNoStickers(true);
        return;
      }
      setRandomSticker({
        id: fetched.id,
        number: fetched.number,
        albumId: fetched.albumId,
      });
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <button
        disabled
        className="px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 cursor-not-allowed"
      >
        Getting random sticker…
      </button>
    );
  }

  if (noStickers) {
    return (
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        No stickers available yet.
      </p>
    );
  }

  if (error) {
    return (
      <button
        onClick={handleGetRandomSticker}
        className="px-4 py-2 rounded-lg border border-red-500 dark:border-red-500/50 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/60"
      >
        Failed to load sticker — try again
      </button>
    );
  }

  if (randomSticker) {
    return (
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={handleGetRandomSticker}
          className="px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800"
        >
          Get a random sticker
        </button>
        <div className="flex flex-col items-center gap-1">
          <span className="text-xl font-semibold text-foreground">
            Sticker #{randomSticker.number}
          </span>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            Album {randomSticker.albumId}
          </span>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={handleGetRandomSticker}
      className="px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800"
    >
      Get a random sticker
    </button>
  );
}
