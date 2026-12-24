import { notFound } from 'next/navigation';
import { fetchAlbum, fetchAlbumStickers } from '@/lib/api';
import { AlbumStickers } from '@/app/albums/album-stickers';
import { ShareButton } from '@/app/albums/share-button';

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

  // Independent fetches run in parallel (no data waterfall).
  const [album, stickers] = await Promise.all([
    fetchAlbum(albumId),
    fetchAlbumStickers(albumId),
  ]);

  if (!album || album.title === '') {
    notFound();
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-start py-32 px-16 bg-white dark:bg-black sm:items-start sm:px-20">
        <div className="flex flex-col items-start gap-2 mb-8 w-full">
          <div className="flex items-start gap-2">
            <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
              {album.title}
            </h1>
            <ShareButton
              url={`${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/album/${albumId}`}
              title={`Cody's Album #${albumId}`}
              label="Share album"
            />
          </div>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            {stickers.length} stickers to collect
          </p>
        </div>
        <AlbumStickers stickers={stickers} />
      </main>
    </div>
  );
}
