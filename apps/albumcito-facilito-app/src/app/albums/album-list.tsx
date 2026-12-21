'use client';

import Link from 'next/link';

export interface AlbumListProps {
  albums: { id: number; title: string }[];
}

export function AlbumList({ albums }: AlbumListProps) {
  return (
    <section aria-label="Cody's albums" className="w-full max-w-3xl">
      <h2 className="text-xl font-semibold text-foreground mb-6">Albums</h2>
      <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {albums.map((album) => (
          <li key={album.id}>
            <Link
              href={`/album/${album.id}`}
              className="block p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-background transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-md transition-colors dark:hover:bg-zinc-900/50"
            >
              <h3 className="font-medium text-foreground">{album.title}</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                View stickers
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
