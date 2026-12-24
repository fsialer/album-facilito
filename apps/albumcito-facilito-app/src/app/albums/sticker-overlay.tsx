'use client';

import { useCallback, useEffect } from 'react';

interface StickerOverlayProps {
  open: boolean;
  stickerNumber: number;
  isOwned?: boolean;
  onClose: () => void;
}

export function StickerOverlay({ open, stickerNumber, isOwned = false, onClose }: StickerOverlayProps) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, handleKeyDown]);

  if (!open) {
    return null;
  }

  const number = String(stickerNumber).padStart(3, '0');

  return (
    <div
      className="bg-black/75 backdrop-blur-sm fixed inset-0 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Sticker detail"
      onClick={onClose}
    >
      <div
        className="max-w-lg w-full rounded-lg border border-zinc-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-2xl p-6 relative"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          aria-label="Close"
          className="absolute top-4 right-4 z-10 rounded-lg p-2 text-zinc-400 dark:text-neutral-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-neutral-800 transition-colors"
          onClick={(event) => { event.stopPropagation(); onClose(); }}
          type="button"
        >
          &times;
        </button>
        <div className="flex items-center gap-3 mb-4 pr-10">
          <span className="text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">#{number}</span>
          {isOwned ? (
            <span className="bg-teal-100 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-700/60 text-teal-900 dark:text-teal-300 rounded-lg px-2.5 py-1 text-xs font-medium">
              Owned
            </span>
          ) : null}
        </div>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight" id="sticker-overlay-title">
          Cody&apos;s Sticker #{stickerNumber}
        </h2>
      </div>
    </div>
  );
}
