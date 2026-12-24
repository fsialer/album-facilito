export function Skeleton() {
  return (
    <div className="aspect-square rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-4 flex flex-col items-center justify-between animate-pulse">
      <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 self-start w-12 h-4 bg-zinc-200 dark:bg-zinc-800 rounded" />
      <div className="w-16 h-10 bg-zinc-200 dark:bg-zinc-800 rounded self-center" />
      <div className="w-full flex items-center justify-between pt-2 border-t border-zinc-200/60 dark:border-zinc-800">
        <span className="h-3 w-12 bg-zinc-200 dark:bg-zinc-800 rounded" />
        <span className="h-4 w-4 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
      </div>
    </div>
  );
}
