import { Suspense } from 'react';

export const metadata = {
  title: 'Loading',
};

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white">
      <div className="flex flex-col items-center gap-4 animate-pulse">
        <div className="w-16 h-16 rounded-full bg-primary dark:bg-white text-white dark:text-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-[32px]">collections_bookmark</span>
        </div>
        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
          Loading your collection…
        </p>
      </div>
      <Suspense fallback={null}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full max-w-3xl mx-auto px-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60 p-3.5 shadow-2xl animate-pulse">
              <div className="flex items-center justify-between mb-3">
                <div className="h-4 w-10 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-6 w-6 rounded-full bg-zinc-200 dark:bg-zinc-800" />
              </div>
              <div className="aspect-square rounded-lg bg-zinc-200 dark:bg-zinc-800 mb-3" />
              <div className="h-5 w-16 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            </div>
          ))}
        </div>
      </Suspense>
    </div>
  );
}
