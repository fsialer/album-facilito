import { Skeleton } from '@/app/popular-stickers/skeleton';

export default function PopularStickersLoading() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start sm:px-20">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left w-full">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Popular Stickers
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            The most liked stickers in Cody&apos;s collection.
          </p>
        </div>
        <section aria-label="Most liked stickers" className="w-full">
          <ul role="list" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[...Array(6)].map((_, index) => (
              <li key={index}>
                <Skeleton />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
