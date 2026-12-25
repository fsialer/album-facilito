import { notFound } from 'next/navigation';
import { fetchAlbum, fetchAlbumStickers, fetchMyStickers } from '@/lib/api';
import type { Album, Sticker } from '@/lib/api';
import { AlbumStickers } from '@/app/albums/album-stickers';
import { TopMenu } from '@/app/components/top-menu';
import { collections_bookmark as CollectionsBookmark, auto_awesome as AutoAwesome } from '@/icons';

// The album and its stickers come from the external API at request time;
// never prerender this route statically so the build never depends on the
// backend being reachable.
export const revalidate = 0;

export default async function AlbumPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const albumId = Number(id);

  let album: Album | undefined;
  let stickers: Sticker[] = [];
  // Independent fetches run in parallel (no data waterfall). A 404 from the
  // API means the album does not exist, so render Next.js' 404 page instead
  // of surfacing a 500.
  try {
    [album, stickers] = await Promise.all([
      fetchAlbum(albumId),
      fetchAlbumStickers(albumId),
    ]);
  } catch (error) {
    if (error instanceof Error && error.message === 'not found') {
      notFound();
    }
    throw error;
  }

  if (!album || album.title === '') {
    notFound();
  }

  // Fetch the user's collection to determine which stickers are owned.
  let ownedStickerIds: number[] = [];
  try {
    const owned = await fetchMyStickers();
    ownedStickerIds = owned.map((sticker) => sticker.id);
  } catch {
    // Not authenticated or no collection yet — treat all stickers as missing.
    ownedStickerIds = [];
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white font-display antialiased transition-colors duration-200">
      <TopMenu />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
        {/* Hero Section */}
        <section className="relative rounded-xl bg-white dark:bg-neutral-900 p-8 sm:p-12 shadow-sm overflow-hidden">
          <div className="max-w-3xl space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-light dark:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              <AutoAwesome className="w-4 h-4" />
              <span>{stickers.length} stickers to collect</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-primary dark:text-white flex items-center gap-3 flex-wrap">
              <CollectionsBookmark className="w-6 h-6 sm:w-8 sm:h-8 text-primary dark:text-white" />
              <span>{album.title}</span>
            </h1>
          </div>
        </section>

        {/* Album Stickers Grid */}
        <section aria-labelledby="album-stickers-heading" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-primary dark:text-white" id="album-stickers-heading">
              Stickers
            </h2>
            <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
              {stickers.length} stickers
            </span>
          </div>
          <AlbumStickers stickers={stickers} ownedStickerIds={ownedStickerIds} />
        </section>
      </main>
    </div>
  );
}
