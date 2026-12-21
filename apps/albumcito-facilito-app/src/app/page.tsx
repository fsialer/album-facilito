import { fetchAlbums } from '@/lib/api';
import { AlbumList } from '@/app/albums/album-list';
import { EngagementSections } from '@/app/albums/engagement-sections';
import { RandomStickerButton } from '@/app/albums/random-sticker-button';
import { AuthNav } from '@/app/auth-nav';

// Cody's albums come from the external API at request time; never prerender
// this route statically so the build never depends on the backend being up.
export const revalidate = 0;

export const metadata = {
  title: "Cody's Albums",
  description: 'Browse Cody’s sticker albums and complete the collection.',
};

export default async function Home() {
  const albums = await fetchAlbums();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <AuthNav />
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start sm:px-20">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Cody’s albums
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Pick an album to see Cody’s stickers and track your collection.
          </p>
        </div>
        <AlbumList albums={albums} />
        <EngagementSections />
        <RandomStickerButton />
      </main>
    </div>
  );
}
