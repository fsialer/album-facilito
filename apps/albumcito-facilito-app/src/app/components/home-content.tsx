'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TopMenu } from '@/app/components/top-menu';
import { Album } from '@/lib/api';
import {
  collections_bookmark as CollectionsBookmark,
  arrow_forward as ArrowForward,
  arrow_back_ios_new as ArrowBackIosNew,
  favorite as Favorite,
  auto_awesome as AutoAwesome,
  explore as Explore,
  flight_takeoff as FlightTakeoff,
  sports_soccer as SportsSoccer,
} from '@/icons';

const FEATURED_STICKERS = [
  {
    id: 1,
    name: 'Summit Compass',
    album: 'Aventuras',
    number: '#014',
    likes: 128,
    liked: false,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMadRaQCGoMbLuEO3ITwTvODs3qTiMAa7l-Kk4wTBcYV6jWfVjjaSHDuUTIjnd9ZA2dKeVC1g3YQZO9eyxXcknPPmSlZ1JPaQe3lysTtyZPaCrPaDgj0CgrU79OgjJO3ZU2KfX4fIm_YO8Qbtn1t08k2Ag16MBjUrPzx07ifI3Slu9cxuIbzn0pvqx6_AXXtbS_HRX7sD3IKDk-oK-roO2i1dQPp0J2FummtCw35_XPG0pSLfmD58Sc4zOSqbYtw',
  },
  {
    id: 2,
    name: 'First Class Stamp',
    album: 'Viajes',
    number: '#007',
    likes: 245,
    liked: true,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzh3Yz0UYsqG4kiKb3PfrprBkRRc-mGAQk9R4FsOi3vfJ89sKXOCVZX_u1T9L1ofAV6t8RVxfN_CQQ2Azrl9Gi0_Q_RUoREdtu_Pi6rgivYEIu0wPFCsDvD_28hpnCNjUDLwdDsmwJzahYf4jZHwMwVMp9K2_dpKYWJNFUJXC6zOFc8fFWuHyrYOpyDARCaULVwQLD8hntP-8OmKQKeRXEKtK8deXzMA_aCs7rvQZEaIz6cRJYnevWf8zjUmw6nA',
  },
  {
    id: 3,
    name: 'Golden Cup',
    album: 'Deportes',
    number: '#001',
    likes: 312,
    liked: false,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBZL6QgixbeRNvvcgPi89q3U0RBPMaGXD9fE5h9q3TgObdBjTcf-gaFNoaYI7aBxDx89qb87qb-nJZ_uWdbn6B4wBrUpOTwmUeXzXgdmjCnKNlF7bNsspd0FimdsIlQNManwpW--cLTsVZdDFWKJ0a3G7bqgCtV-SgmG6Z9qPCYrm7s9gF5EK47unENvRttKO7EYn0YkDGJCgcZc8tX9V38jRnjiTS85Kb7D4KodSedOyZThUCSDErGxCkw3R9ww',
  },
  {
    id: 4,
    name: 'Night Campfire',
    album: 'Aventuras',
    number: '#021',
    likes: 189,
    liked: false,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtXiHGO5meKzxzi3Cd49TZWlOErzoBkm8vJ8rqmXeIIWh57KcVk1G8zFckLoIZgV8EGEYe9O0P2g_JVVzyMxl0ecTOOLGJTj78OuYmfHyEctbwyjX8D6v0Xi81YyeB6kllzVKOP2zP5ZqgSYj5n2bk7_E7xfh3LUcA9i9lyirTC_IAmibSNMu26TWg1ndqbZhzpcf6LQoDFR1DwrnrN7GeBrBAkxWbyI48LfSMa7I04JbFzJKrDanp58FeH3FUAQ',
  },
];

const RANDOM_STICKERS = [
  'Unlocked: Cosmic Capybara #042!',
  'Unlocked: Neon Toucan #019!',
  'Unlocked: Alpine Fox #033!',
  'Unlocked: Retro Polaroid #011!',
  'Unlocked: Stadium Flare #028!',
];

const initialLikes: Record<string, number> = {};
const initialLiked: Record<string, boolean> = {};
FEATURED_STICKERS.forEach((s) => {
  initialLikes[s.id] = s.likes;
  initialLiked[s.id] = s.liked;
});

interface HomeContentProps {
  albums: Album[];
}

export function HomeContent({ albums }: HomeContentProps) {
  const [toastVisible, setToastVisible] = useState(false);
  const [toastTitle, setToastTitle] = useState('');
  const [likedStickers, setLikedStickers] = useState<Record<string, boolean>>(initialLiked);
  const [stickerLikes, setStickerLikes] = useState<Record<string, number>>(initialLikes);

  const handleLikeClick = (id: string) => {
    setLikedStickers((prev) => {
      const newLiked = { ...prev };
      newLiked[id] = !(newLiked[id] === true);
      return newLiked;
    });
    setStickerLikes((prev) => {
      const newLikes = { ...prev };
      const currentlyLiked = Boolean(prev[id]);
      newLikes[id] = currentlyLiked ? (prev[id] || 0) - 1 : (prev[id] || 0) + 1;
      return newLikes;
    });
  };

  const handleRandomStickerClick = () => {
    const pick = RANDOM_STICKERS[Math.floor(Math.random() * RANDOM_STICKERS.length)];
    setToastTitle(pick);
    setToastVisible(true);
  };

  const handleCloseToast = () => {
    setToastVisible(false);
  };

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white font-display antialiased transition-colors duration-200">
      <TopMenu />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
        {/* Hero Section */}
        <section className="relative rounded-xl bg-white dark:bg-neutral-900 p-8 sm:p-12 shadow-sm overflow-hidden">
          <div className="max-w-3xl space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-light dark:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              <AutoAwesome className="w-4 h-4" />
              <span>2025 Collector’s Edition</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-primary dark:text-white flex items-center gap-3 flex-wrap">
              <CollectionsBookmark className="w-6 h-6 sm:w-8 sm:h-8 text-primary dark:text-white" />
              <span>Cody’s Sticker Albums</span>
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
              Explore curated sticker books from every adventure, trip, and matchday. Collect rare editions and track
              your favorite moments.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={handleRandomStickerClick}
                className="group relative overflow-hidden inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-primary dark:bg-white text-white dark:text-primary font-semibold text-sm sm:text-base shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
                id="random-sticker-btn"
              >
                <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/25 dark:via-primary/20 to-transparent -translate-x-full pointer-events-none"></span>
                <ArrowBackIosNew
                  className="w-5 h-5 group-hover:rotate-12 transition-transform duration-200"
                />
                <span>Get a random sticker</span>
              </button>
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
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={album.title}
                    src={`https://lh3.googleusercontent.com/aida-public/AB6AXuDIB_rdMGeeLT7WtGe6fEZMNdS19Sr7Y3ruJQvBNU6oIjY_3XacAS6wdsE2e0kcbpQHhBcSBe-c7aaOUN0haD70FGuG1i7iUttSfCc0-AQ1lHPWsJiBD-STDEQ5ZM_NjcolJWEwXVOuIMnHiABij1gvrw5ltDhY3aChNI9lSkwelpO3eIWZWN2EowVjOMXMFeZDAytMoPXXf-qA0WBxSe57W4gnJJeLUDHPI_zPyNR4wYJBNiiW_eTHbhEA-vAgUA`}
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
                Community favorites from Cody’s latest packs
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_STICKERS.map((sticker) => (
              <div
                key={sticker.id}
                className="bg-white dark:bg-neutral-900 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4"
              >
                <div className="aspect-square rounded-lg bg-background-light dark:bg-neutral-800 overflow-hidden p-4 flex items-center justify-center">
                  <img
                    className="w-full h-full object-contain rounded-lg"
                    alt={sticker.name}
                    src={sticker.imageUrl}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-primary dark:text-white">
                      {sticker.name}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {sticker.album} • {sticker.number}
                    </p>
                  </div>
                  <button
                    onClick={() => handleLikeClick(String(sticker.id))}
                    className={`like-btn group flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-background-light dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors`}
                  >
                    <Favorite
                      className={`w-6 h-6 transition-transform ${
                        likedStickers[sticker.id]
                          ? 'text-primary dark:text-white'
                          : 'text-neutral-600 dark:text-neutral-300'
                      } ${likedStickers[sticker.id] ? 'animate-heart-pop' : ''}`}
                    />
                    <span className="like-count text-xs font-semibold text-neutral-700 dark:text-neutral-200">
                      {stickerLikes[sticker.id]}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Random Sticker Toast Notification */}
      {toastVisible && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full sm:w-auto bg-white dark:bg-neutral-900 rounded-lg shadow-lg p-4 flex items-center gap-3.5 transition-all duration-300" id="sticker-toast">
          <div className="w-10 h-10 rounded-lg bg-primary dark:bg-white text-white dark:text-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]">stars</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-primary dark:text-white truncate" id="toast-title">
              {toastTitle}
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Added to your Aventuras album
            </p>
          </div>
          <button
            onClick={handleCloseToast}
            aria-label="Close notification"
            className="p-1 rounded-lg text-neutral-400 hover:text-primary dark:hover:text-white transition-colors"
            id="close-toast"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      )}

    </div>
  );
}
