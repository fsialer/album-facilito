import { fetchAlbums } from '@/lib/api';
import { HomeContent } from '@/app/components/home-content';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

// Cody's albums come from the external API at request time; never prerender
// this route statically so the build never depends on the backend being up.
export const revalidate = 0;

export const metadata = {
  title: "Cody's Albums",
  description: 'Browse Cody’s sticker albums and complete the collection.',
  openGraph: {
    title: "Cody's Albums — Albumcito Facilito",
    description: 'Browse Cody’s sticker albums and complete the collection.',
    type: 'website',
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/og/home`,
        width: 1200,
        height: 630,
        alt: "Cody's Sticker Albums",
      },
    ],
  },
};

export default async function Home() {
  const albums = await fetchAlbums();
  return <HomeContent albums={albums} />;
}
