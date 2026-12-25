import Link from 'next/link';
import { fetchTopStickers } from '@/lib/api';
import { StickerCard } from '@/app/components/sticker-card';
import { TopMenu } from '@/app/components/top-menu';
import { arrow_back_ios_new as ArrowBackIosNew } from '@/icons';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

// Popular stickers come from the external API at request time; never prerender
// this route statically so the build never depends on the backend being up.
export const revalidate = 0;

export const metadata = {
  title: 'Popular Stickers — Albumcito Facilito',
  description: "The most liked stickers in Cody&apos;s collection.",
  openGraph: {
    title: 'Popular Stickers — Albumcito Facilito',
    description: "The most liked stickers in Cody&apos;s collection.",
    type: 'website',
    url: `${SITE_URL}/popular-stickers`,
    images: [
      {
        url: `${SITE_URL}/og/popular-stickers`,
        width: 1200,
        height: 630,
        alt: 'Popular Stickers',
      },
    ],
  },
};

export default async function PopularStickersPage() {
  const stickers = await fetchTopStickers();

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white transition-colors duration-200 antialiased">
      <TopMenu />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
        <section className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-primary dark:hover:text-white transition-colors duration-200"
          >
            <ArrowBackIosNew className="w-4 h-4 shrink-0" />
            <span>Back to Home</span>
          </Link>
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary dark:text-white">
              Popular Stickers
            </h1>
            <p className="text-base sm:text-lg text-neutral-500 dark:text-neutral-400">
              The most liked stickers in Cody&apos;s collection.
            </p>
          </div>
        </section>
        <section aria-label="Most liked stickers">
          {stickers.length === 0 ? (
            <p className="text-center py-8 text-neutral-500 dark:text-neutral-400">
              No popular stickers yet.
            </p>
          ) : (
            <ul role="list" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {stickers.map((sticker) => (
                <li key={sticker.id}>
                  <StickerCard sticker={sticker} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
