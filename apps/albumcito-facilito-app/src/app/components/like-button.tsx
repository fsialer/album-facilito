'use client';

import { useState } from 'react';
import { likeSticker, unlikeSticker } from '@/lib/api';
import { favorite as Favorite } from '@/icons';

interface LikeButtonProps {
  stickerId: number;
  albumId: number;
  liked: boolean;
  likeCount: number;
  onLike?: (liked: boolean, likeCount: number) => void;
  disabled?: boolean;
}

export function LikeButton({
  stickerId,
  albumId,
  liked,
  likeCount,
  onLike,
  disabled = false,
}: LikeButtonProps) {
  const [isLiked, setIsLiked] = useState(liked);
  const [count, setCount] = useState(likeCount);
  const [error, setError] = useState(false);

  async function handleClick() {
    if (disabled || error) return;
    setError(false);

    const nextLiked = !isLiked;

    if (onLike) {
      // Parent controls state — notify and let parent update
      onLike(nextLiked, nextLiked ? count + 1 : Math.max(0, count - 1));
      setIsLiked(nextLiked);
      setCount(nextLiked ? count + 1 : Math.max(0, count - 1));
      return;
    }

    // Self-managed: call the API directly
    try {
      if (nextLiked) {
        const { likeCount: newCount } = await likeSticker(albumId, stickerId);
        setIsLiked(true);
        setCount(newCount);
      } else {
        const { likeCount: newCount } = await unlikeSticker(albumId, stickerId);
        setIsLiked(false);
        setCount(newCount);
      }
    } catch {
      setError(true);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled || error}
      aria-pressed={isLiked}
      aria-label={isLiked ? 'Unlike sticker' : 'Like sticker'}
      type="button"
      className={`p-1 -mr-1 rounded-full transition-colors active:scale-90 ${
        isLiked ? 'text-red-500' : 'text-zinc-400 hover:text-red-500 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
      } ${error ? 'opacity-50' : ''}`}
    >
      <Favorite className={`w-5 h-5 transition-colors ${isLiked ? 'text-red-500' : 'text-zinc-400'}`} />
      {error && (
        <span className="sr-only">Error al marcar como favorito. Intenta de nuevo.</span>
      )}
    </button>
  );
}
