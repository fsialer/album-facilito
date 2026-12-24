'use client';

import { useCallback, useEffect } from 'react';

interface StickerOverlayProps {
  open: boolean;
  stickerNumber: number;
  onClose: () => void;
}

export function StickerOverlay({ open, stickerNumber, onClose }: StickerOverlayProps) {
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

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Sticker detail"
      onClick={onClose}
    >
      <div className="absolute top-4 right-4" onClick={(event) => { event.stopPropagation(); onClose(); }}>
        <button className="rounded-full bg-white p-2 text-zinc-900" aria-label="Close">
          ✕
        </button>
      </div>
      <div
        className="text-9xl font-bold text-white"
        onClick={(event) => event.stopPropagation()}
      >
        {stickerNumber}
      </div>
    </div>
  );
}
