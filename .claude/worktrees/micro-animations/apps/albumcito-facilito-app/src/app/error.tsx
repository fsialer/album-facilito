'use client';

export default function Error({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <h2 className="text-xl font-semibold text-foreground">Something went wrong!</h2>
      <button
        onClick={() => reset()}
        className="mt-4 rounded-full bg-black px-5 py-2 text-background font-medium hover:bg-zinc-800 dark:hover:bg-zinc-100"
      >
        Try again
      </button>
    </div>
  );
}
