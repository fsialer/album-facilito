import Link from 'next/link';

export const metadata = {
  title: 'About — Albumcito Facilito',
  description: 'Learn about Albumcito Facilito and how to collect Cody’s sticker albums.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start sm:px-20">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            About Albumcito Facilito
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Albumcito Facilito helps you collect Cody’s sticker albums. Browse Cody’s
            collections, mark which stickers you own, and track which ones are still
            missing to complete the album.
          </p>
        </div>
        <section className="flex flex-col gap-4 w-full max-w-md text-sm text-zinc-600 dark:text-zinc-400 sm:text-left sm:max-w-lg">
          <h2 className="text-lg font-semibold text-black dark:text-zinc-50">How to collect stickers</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Pick an album from the home page to see all of Cody’s stickers.
            </li>
            <li>
              Mark a sticker as owned when you add it to your collection.
            </li>
            <li>
              Tap &ldquo;Get a random sticker&rdquo; to discover a sticker at random.
            </li>
            <li>
              Watch your owned stickers grow and see what’s still missing to complete
              each album.
            </li>
          </ul>
          <p className="mt-4">
            Start collecting by visiting <Link href="/">the home page</Link>.
          </p>
        </section>
      </main>
    </div>
  );
}
