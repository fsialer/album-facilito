interface OwnedMissingBadgeProps {
  owned: boolean;
}

export function OwnedMissingBadge({ owned }: OwnedMissingBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
        owned
          ? 'bg-teal-100 dark:bg-teal-900/80 border border-teal-200/80 dark:border-teal-800/60 text-teal-900 dark:text-teal-200'
          : 'bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
      }`}
    >
      {owned ? 'Owned' : 'Missing'}
    </span>
  );
}
