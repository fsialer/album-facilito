import { fetchAlbums } from '@/lib/api';
import { HomeContent } from '@/app/components/home-content';

// Cody's albums come from the external API at request time; never prerender
// this route statically so the build never depends on the backend being up.
export const revalidate = 0;

export const metadata = {
  title: "Cody's Albums",
  description: 'Browse Cody’s sticker albums and complete the collection.',
};

export default async function Home() {
  const albums = await fetchAlbums();
  return <HomeContent albums={albums} />;
}
