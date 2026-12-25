import Link from 'next/link';
import { TopMenu } from '@/app/components/top-menu';
import {
  collections_bookmark as CollectionsBookmark,
  arrow_forward as ArrowForward,
  check_circle as CheckCircle,
  shuffle as Shuffle,
  track_changes as TrackChanges,
  sentiment_satisfied as SentimentSatisfied,
  info as Info,
} from '@/icons';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata = {
  title: 'About — Albumcito Facilito',
  description: 'Learn about Albumcito Facilito and how to collect Cody’s sticker albums.',
  openGraph: {
    title: 'About — Albumcito Facilito',
    description: 'Learn about Albumcito Facilito and how to collect Cody’s sticker albums.',
    type: 'website',
    url: `${SITE_URL}/about`,
    images: [
      {
        url: `${SITE_URL}/og/about`,
        width: 1200,
        height: 630,
        alt: 'About Albumcito Facilito',
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white antialiased transition-colors duration-200">
      <TopMenu />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 space-y-16 sm:space-y-24">
        {/* Hero Section */}
        <section className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-6">
            <Info className="text-base text-primary dark:text-white" />
            <span>About the App</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary dark:text-white flex items-center gap-3">
            <span>About Albumcito Facilito</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Albumcito Facilito is your digital home for collecting Cody&apos;s sticker albums. Explore curated
            collections across exciting themes like adventures, travel, and sports, claim new stickers as you go,
            and keep track of your favorite discoveries all in one clean, organized space.
          </p>
        </section>

        {/* How to collect stickers Section */}
        <section aria-labelledby="how-to-collect-heading">
          <div className="mb-8 sm:mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-primary dark:text-white" id="how-to-collect-heading">
              How to collect stickers
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Four simple steps to build and manage your personal sticker collection.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-white dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors duration-200">
              <div>
                <div className="w-12 h-12 rounded-full bg-background-light dark:bg-neutral-700/70 border border-neutral-200 dark:border-neutral-600 flex items-center justify-center mb-5 text-primary dark:text-white">
                  <CollectionsBookmark className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-primary dark:text-white mb-2">
                  Browse Albums
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Explore curated sticker books and themed collections across adventures, travel, and sports.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-700/60 text-xs font-semibold text-neutral-400 dark:text-neutral-500">
                Step 01
              </div>
            </div>
            {/* Step 2 */}
            <div className="bg-white dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors duration-200">
              <div>
                <div className="w-12 h-12 rounded-full bg-background-light dark:bg-neutral-700/70 border border-neutral-200 dark:border-neutral-600 flex items-center justify-center mb-5 text-primary dark:text-white">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-primary dark:text-white mb-2">
                  Claim Your Stickers
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Pick your starter sticker and add new ones to your collection as you unlock them.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-700/60 text-xs font-semibold text-neutral-400 dark:text-neutral-500">
                Step 02
              </div>
            </div>
            {/* Step 3 */}
            <div className="bg-white dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors duration-200">
              <div>
                <div className="w-12 h-12 rounded-full bg-background-light dark:bg-neutral-700/70 border border-neutral-200 dark:border-neutral-600 flex items-center justify-center mb-5 text-primary dark:text-white">
                  <Shuffle className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-primary dark:text-white mb-2">
                  Get Random Stickers
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Discover surprise stickers to complete your album and find rare themed editions.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-700/60 text-xs font-semibold text-neutral-400 dark:text-neutral-500">
                Step 03
              </div>
            </div>
            {/* Step 4 */}
            <div className="bg-white dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors duration-200">
              <div>
                <div className="w-12 h-12 rounded-full bg-background-light dark:bg-neutral-700/70 border border-neutral-200 dark:border-neutral-600 flex items-center justify-center mb-5 text-primary dark:text-white">
                  <TrackChanges className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-primary dark:text-white mb-2">
                  Track Your Progress
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Monitor your collection stats and keep your favorite stickers organized in one place.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-700/60 text-xs font-semibold text-neutral-400 dark:text-neutral-500">
                Step 04
              </div>
            </div>
          </div>
        </section>

        {/* Empty State Message for New Users */}
        <section aria-label="Get Started">
          <div className="rounded-lg border-2 border-dashed border-neutral-300 dark:border-neutral-700 bg-white/60 dark:bg-neutral-800/30 p-8 sm:p-10 text-center max-w-3xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-background-light dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center mx-auto mb-4 text-neutral-600 dark:text-neutral-300">
              <SentimentSatisfied className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-primary dark:text-white mb-2">
              New to Albumcito Facilito?
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-6">
              Sign up or complete onboarding to start collecting your first stickers and building your themed
              albums.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/signup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-primary text-white dark:bg-white dark:text-primary hover:opacity-90 transition-opacity duration-200 active:scale-95"
              >
                <span>Start Collecting</span>
                <ArrowForward className="w-[18px] h-[18px]" />
              </Link>
              <Link
                href="/popular-stickers"
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg border border-neutral-300 dark:border-neutral-700 text-primary dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors duration-200 active:scale-95"
              >
                Browse Popular Stickers
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
