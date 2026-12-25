// This file is a placeholder; Next.js will use the route segment's own
// loading.tsx if present. We keep it minimal so album pages stream their
// shell while the API fetches in parallel.

export default function AlbumLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white p-6">
      <div className="text-center max-w-md">
        <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mx-auto mb-4 text-neutral-400 dark:text-neutral-500 animate-pulse">
          <span className="material-symbols-outlined text-[28px]">collections_bookmark</span>
        </div>
        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
          Loading album stickers…
        </p>
      </div>
    </div>
  );
}
