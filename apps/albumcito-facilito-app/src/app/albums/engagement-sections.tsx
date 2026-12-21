'use client';

import { useEffect, useState } from 'react';
import {
  fetchTopStickers,
  fetchLikedAlbums,
  likeSticker,
  unlikeSticker,
  likeAlbum,
  unlikeAlbum,
} from '@/lib/api';

interface StickerCardProps {
  sticker: { id: number; number: number; likeCount: number };
  albumId: number;
}

function StickerCard({ sticker, albumId }: StickerCardProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(sticker.likeCount ?? 0);

  async function handleLike() {
    if (liked) {
      const { likeCount } = await unlikeSticker(albumId, sticker.id);
      setLiked(false);
      setLikeCount(likeCount);
    } else {
      const { likeCount } = await likeSticker(albumId, sticker.id);
      setLiked(true);
      setLikeCount(likeCount);
    }
  }

  return (
    <div className="flex flex-col items-center gap-1 transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-md">
      <button
        onClick={handleLike}
        className={`aspect-square rounded-lg flex items-center justify-center font-medium transition-colors transition-transform duration-200 active:scale-95 ${
          liked
            ? 'border-2 border-emerald-500 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
            : 'border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300'
        }`}
      >
        {sticker.number}
      </button>
      <span className="text-xs text-zinc-500 dark:text-zinc-400">{likeCount} like{likeCount === 1 ? '' : 's'}</span>
    </div>
  );
}

interface AlbumCardProps {
  album: { id: number; title: string; likeCount: number };
}

function AlbumCard({ album }: AlbumCardProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(album.likeCount ?? 0);

  async function handleLike() {
    if (liked) {
      const { likeCount } = await unlikeAlbum(album.id);
      setLiked(false);
      setLikeCount(likeCount);
    } else {
      const { likeCount } = await likeAlbum(album.id);
      setLiked(true);
      setLikeCount(likeCount);
    }
  }

  return (
    <div className="flex flex-col items-center gap-1 transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-md">
      <button
        onClick={handleLike}
        className={`px-3 py-1 rounded-lg border font-medium transition-colors transition-transform duration-200 active:scale-95 ${
          liked
            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300'
        }`}
      >
        {album.title}
      </button>
      <span className="text-xs text-zinc-500 dark:text-zinc-400">{likeCount} like{likeCount === 1 ? '' : 's'}</span>
    </div>
  );
}

export function EngagementSections() {
  const [topStickers, setTopStickers] = useState<{ id: number; number: number; albumId: number; likeCount: number }[]>([]);
  const [topAlbums, setTopAlbums] = useState<{ id: number; title: string; likeCount: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchTopStickers(), fetchLikedAlbums()])
      .then(([stickers, albums]) => {
        setTopStickers(
          stickers.map((s) => ({ id: s.id, number: s.number, albumId: s.albumId, likeCount: s.likeCount ?? 0 })),
        );
        setTopAlbums(
          albums.map((a) => ({ id: a.id, title: a.title, likeCount: a.likeCount ?? 0 })),
        );
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="w-full max-w-3xl">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">Loading popular content…</p>
      </section>
    );
  }

  return (
    <section className="w-full max-w-3xl mt-12">
      <h2 className="text-xl font-semibold text-foreground mb-6">Top Stickers</h2>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
        The most liked stickers in Cody&apos;s collection.
      </p>
      <ul role="list" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {topStickers.length === 0 ? (
          <li className="col-span-full text-center py-4 text-zinc-500 dark:text-zinc-400">
            No stickers yet.
          </li>
        ) : (
          topStickers.map((sticker) => (
            <li key={sticker.id}>
              <StickerCard sticker={sticker} albumId={sticker.albumId} />
            </li>
          ))
        )}
      </ul>

      <h2 className="text-xl font-semibold text-foreground mb-6 mt-8">Liked Albums</h2>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
        The most liked albums — a great place to start collecting.
      </p>
      <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {topAlbums.length === 0 ? (
          <li className="col-span-full text-center py-4 text-zinc-500 dark:text-zinc-400">
            No albums yet.
          </li>
        ) : (
          topAlbums.map((album) => (
            <li key={album.id}>
              <AlbumCard album={album} />
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
