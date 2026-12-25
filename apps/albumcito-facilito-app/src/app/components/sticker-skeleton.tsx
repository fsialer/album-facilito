export function StickerSkeleton() {
  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60 p-3.5 shadow-2xl animate-pulse">
      <div className="flex items-center justify-between mb-3">
        <div className="h-4 w-10 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-6 w-6 rounded-full bg-zinc-200 dark:bg-zinc-800" />
      </div>
      <div className="aspect-square rounded-lg bg-zinc-200 dark:bg-zinc-800 mb-3" />
      <div className="h-5 w-16 rounded-full bg-zinc-200 dark:bg-zinc-800" />
    </div>
  );
}
