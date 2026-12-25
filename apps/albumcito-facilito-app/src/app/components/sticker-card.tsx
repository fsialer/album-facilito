'use client';

import Image from 'next/image';
import { LikeButton } from '@/app/components/like-button';
import { OwnedMissingBadge } from '@/app/components/owned-missing-badge';

export interface StickerCardProps {
  sticker: { id: number; number: number; albumId: number; likeCount?: number; imageUrl?: string };
  owned?: boolean;
  liked?: boolean;
  likeCount?: number;
  onLike?: (liked: boolean, likeCount: number) => void;
}

export function StickerCard({
  sticker,
  owned = false,
  liked: initialLiked = false,
  likeCount: initialLikeCount,
  onLike,
}: StickerCardProps) {
  const number = String(sticker.number).padStart(3, '0');

  return (
    <div
      className={`group relative aspect-square rounded-lg border p-4 flex flex-col items-center justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-200 ${
        owned
          ? 'border-teal-300 dark:border-teal-700/60 bg-teal-50 dark:bg-teal-950/60'
          : 'border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60'
      }`}
    >
      <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 self-start">
        #{sticker.id}
      </span>
      {sticker.imageUrl ? (
        <Image
          className="w-full h-24 object-contain rounded-lg mb-2"
          alt={`Sticker #${number}`}
          src={sticker.imageUrl}
          width={120}
          height={120}
          quality={85}
          loading="lazy"
        />
      ) : (
        <div className="h-24 w-full rounded-lg bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center mb-2 text-zinc-500 dark:text-zinc-400 text-xs">
          No image
        </div>
      )}
      <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary dark:text-white select-none">
        #{number}
      </div>
      <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 self-start mt-1">
        {sticker.number}
      </span>
      <OwnedMissingBadge owned={owned} />
      <div className="w-full flex items-center justify-between pt-2 border-t border-zinc-200/70 dark:border-zinc-800/80">
        <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
          {initialLikeCount ?? sticker.likeCount ?? 0} like{(initialLikeCount ?? sticker.likeCount ?? 0) === 1 ? '' : 's'}
        </span>
        <LikeButton
          stickerId={sticker.id}
          albumId={sticker.albumId}
          liked={initialLiked}
          likeCount={initialLikeCount ?? sticker.likeCount ?? 0}
          onLike={onLike}
        />
      </div>
    </div>
  );
}
