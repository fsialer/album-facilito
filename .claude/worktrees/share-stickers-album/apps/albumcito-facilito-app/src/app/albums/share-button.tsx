'use client';

import { useState } from 'react';
import { ShareModal } from './share-modal';

interface ShareButtonProps {
  url: string;
  title: string;
  label?: string;
  size?: 'default' | 'compact';
}

export function ShareButton({ url, title, label = 'Share', size = 'default' }: ShareButtonProps) {
  const [open, setOpen] = useState(false);

  const base =
    'inline-flex items-center justify-center rounded-md border border-transparent bg-transparent font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100 focus-visible:ring-offset-1 active:scale-95';
  const defaultClasses =
    'px-3 py-2 text-sm gap-1 border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800';
  const compactClasses =
    'p-1.5 text-xs gap-1 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 text-zinc-400 dark:text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-800/20 hover:text-zinc-600 dark:hover:text-zinc-300';

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={(event) => {
          event.stopPropagation();
          setOpen(true);
        }}
        className={`${base} ${size === 'compact' ? compactClasses : defaultClasses}`}
        aria-label={label}
      >
        <span className="text-xs">↗</span>
        {size === 'default' && <span>{label}</span>}
      </button>
      <ShareModal open={open} onClose={() => setOpen(false)} url={url} title={title} />
    </div>
  );
}
