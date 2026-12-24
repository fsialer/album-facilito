'use client';

import { useState } from 'react';

import { likeSticker, unlikeSticker } from '@/lib/api';
import { favorite as Favorite } from '@/icons';

interface StickerCardProps {
  sticker: { id: number; number: number; albumId: number; likeCount?: number };
}

export function StickerCard({ sticker }: StickerCardProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(sticker.likeCount ?? 0);
  const [error, setError] = useState(false);

  async function handleLike() {
    try {
      setError(false);
      if (liked) {
        const { likeCount } = await unlikeSticker(sticker.albumId, sticker.id);
        setLiked(false);
        setLikeCount(likeCount);
      } else {
        const { likeCount } = await likeSticker(sticker.albumId, sticker.id);
        setLiked(true);
        setLikeCount(likeCount);
      }
    } catch {
      setError(true);
    }
  }

  return (
    <div
      className="group relative aspect-square rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-4 flex flex-col items-center justify-between hover:-translate-y-1 hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200"
    >
      <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 self-start">
        #{sticker.id}
      </span>
      <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white select-none">
        #{String(sticker.number).padStart(3, '0')}
      </div>
      <div className="w-full flex items-center justify-between pt-2 border-t border-zinc-200/70 dark:border-zinc-800/80">
        <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
          {likeCount} like{likeCount === 1 ? '' : 's'}
        </span>
        <button
          onClick={handleLike}
          disabled={error}
          aria-label={`Like sticker #${sticker.number}`}
          aria-pressed={liked}
          className={`p-1 -mr-1 rounded-full transition-colors active:scale-90 ${
            liked
              ? 'text-red-500'
              : 'text-zinc-400 hover:text-red-500 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
          }`}
          type="button"
        >
          <Favorite
            className={`w- h-5 transition-colors ${liked ? 'text-red-500' : 'text-zinc-400'}`}
          />
        </button>
      </div>
    </div>
  );
}
