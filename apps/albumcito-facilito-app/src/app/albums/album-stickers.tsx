'use client';

export interface AlbumStickersProps {
  stickers: { id: number; number: number; albumId: number }[];
}

export function AlbumStickers({ stickers }: AlbumStickersProps) {
  return (
    <section aria-label="Album stickers" className="w-full max-w-3xl">
      <h2 className="text-xl font-semibold text-foreground mb-6">Stickers</h2>
      <ul role="list" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {stickers.map((sticker) => (
          <li key={sticker.id} className="aspect-square rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center">
            <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
              {sticker.number}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
