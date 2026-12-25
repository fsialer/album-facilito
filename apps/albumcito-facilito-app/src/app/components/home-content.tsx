'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TopMenu } from '@/app/components/top-menu';
import { StickerCard } from '@/app/components/sticker-card';
import { RandomStickerButton } from '@/app/albums/random-sticker-button';
import { fetchTopStickers } from '@/lib/api';
import type { Album, Sticker } from '@/lib/api';
import {
  collections_bookmark as CollectionsBookmark,
  arrow_forward as ArrowForward,
  auto_awesome as AutoAwesome,
  explore as Explore,
  flight_takeoff as FlightTakeoff,
  sports_soccer as SportsSoccer,
} from '@/icons';

interface HomeContentProps {
  albums: Album[];
}

export function HomeContent({ albums }: HomeContentProps) {
  const [featuredStickers, setFeaturedStickers] = useState<Sticker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const top = await fetchTopStickers();
        if (!mounted) return;
        setFeaturedStickers(top);
      } catch {
        if (!mounted) return;
        setError('No se pudieron cargar los stickers destacados. Intenta de nuevo más tarde.');
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    }

    void load();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white font-display antialiased transition-colors duration-200">
        <TopMenu />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
          <section className="relative rounded-xl bg-white dark:bg-neutral-900 p-8 sm:p-12 shadow-sm overflow-hidden">
            <div className="max-w-3xl space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-light dark:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                <AutoAwesome className="w-4 h-4" />
                <span>2025 Collector&rsquo;s Edition</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-primary dark:text-white flex items-center gap-3 flex-wrap">
                <CollectionsBookmark className="w-6 h-6 sm:w-8 sm:h-8 text-primary dark:text-white" />
                <span>Cody&rsquo;s Sticker Albums</span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
                Explore curated sticker books from every adventure, trip, and matchday. Collect rare editions and track
                your favorite moments.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <RandomStickerButton />
              </div>
            </div>
          </section>
          <p className="text-center text-zinc-500 dark:text-zinc-400">Loading your albums…</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white font-display antialiased transition-colors duration-200">
        <TopMenu />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
          <section className="relative rounded-xl bg-white dark:bg-neutral-900 p-8 sm:p-12 shadow-sm overflow-hidden">
            <div className="max-w-3xl space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-light dark:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                <AutoAwesome className="w-4 h-4" />
                <span>2025 Collector&rsquo;s Edition</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-primary dark:text-white flex items-center gap-3 flex-wrap">
                <CollectionsBookmark className="w-6 h-6 sm:w-8 sm:h-8 text-primary dark:text-white" />
                <span>Cody&rsquo;s Sticker Albums</span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
                Explore curated sticker books from every adventure, trip, and matchday. Collect rare editions and track
                your favorite moments.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <RandomStickerButton />
              </div>
            </div>
          </section>
          <p className="text-center text-zinc-500 dark:text-zinc-400">{error}</p>
        </main>
      </div>
    );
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
              <span>2025 Collector&rsquo;s Edition</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-primary dark:text-white flex items-center gap-3 flex-wrap">
              <CollectionsBookmark className="w-6 h-6 sm:w-8 sm:h-8 text-primary dark:text-white" />
              <span>Cody&rsquo;s Sticker Albums</span>
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
              Explore curated sticker books from every adventure, trip, and matchday. Collect rare editions and track
              your favorite moments.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <RandomStickerButton />
            </div>
          </div>
        </section>

        {/* Responsive Album Grid */}
        <section aria-labelledby="albums-heading" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-primary dark:text-white" id="albums-heading">
              Your Collections
            </h2>
            <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
              {albums.length} active albums
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {albums.map((album) => (
              <article
                key={album.id}
                className="group bg-white dark:bg-neutral-900 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-48 w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                  <Image
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={album.title}
                    fill
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIB_rdMGeeLT7WtGe6fEZMNdS19Sr7Y3ruJQvBNU6oIjY_3XacAS6wdsE2e0kcbpQHhBcSBe-c7aaOUN0haD70FGuG1i7iUttSfCc0-AQ1lHPWsJiBD-STDEQ5ZM_NjcolJWEwXVOuIMnHiABij1gvrw5ltDhY3aChNI9lSkwelpO3eIWZWN2EowVjOMXMFeZDAytMoPXXf-qA0WBxSe57W4gnJJeLUDHPI_zPyNR4wYJBNiiW_eTHbhEA-vAgUA"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    quality={85}
                    priority={album.id === 1}
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm text-xs font-bold text-primary dark:text-white shadow-sm">
                    {album.likeCount ?? 0} stickers
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-background-light dark:bg-neutral-800 text-primary dark:text-white">
                        {album.id === 1 ? (
                          <Explore className="w-5 h-5" />
                        ) : album.id === 2 ? (
                          <FlightTakeoff className="w-5 h-5" />
                        ) : (
                          <SportsSoccer className="w-5 h-5" />
                        )}
                      </div>
                      <Link
                        href={`/album/${album.id}`}
                        className="text-primary dark:text-white hover:opacity-80 transition-opacity"
                      >
                        <h3 className="text-xl font-bold text-primary dark:text-white">{album.title}</h3>
                      </Link>
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {album.description}
                    </p>
                  </div>
                  <Link
                    href={`/album/${album.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary dark:text-white group-hover:gap-2.5 transition-all duration-200 pt-2"
                  >
                    <span>Open album</span>
                    <ArrowForward className="w-[18px] h-[18px]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Engagement Section: Featured Stickers */}
        <section aria-labelledby="featured-heading" className="space-y-6" id="featured-stickers">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-primary dark:text-white" id="featured-heading">
                Featured Stickers
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                Community favorites from Cody&rsquo;s latest packs
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredStickers.map((sticker) => (
              <li key={sticker.id}>
                <StickerCard sticker={sticker} />
              </li>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
