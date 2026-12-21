'use client';

import { useCallback, useEffect, useState } from 'react';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  url: string;
  title: string;
}

/** Build platform intent URLs that wrap the deep link for sharing. */
function socialUrls(url: string, text: string) {
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(text);
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
    whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
  } as const;
}

export function ShareModal({ open, onClose, url, title }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const urls = socialUrls(url, title);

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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API blocked or non-secure context — fall back below.
    }
  };

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Share"
      onClick={onClose}
    >
      <div
        className="absolute inset-0"
        onClick={(event) => event.stopPropagation()}
      />
      <div
        className="relative w-full max-w-md mx-4 bg-white dark:bg-zinc-900 rounded-xl shadow-lg p-6 flex flex-col gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="text-lg font-semibold text-foreground">Share</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{title}</p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => window.open(urls.facebook, '_blank', 'noopener,noreferrer')}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
            aria-label="Share on Facebook"
          >
            Facebook
          </button>
          <button
            onClick={() => window.open(urls.twitter, '_blank', 'noopener,noreferrer')}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors"
            aria-label="Share on X / Twitter"
          >
            X / Twitter
          </button>
          <button
            onClick={() => window.open(urls.whatsapp, '_blank', 'noopener,noreferrer')}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
            aria-label="Share on WhatsApp"
          >
            WhatsApp
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50"
            aria-label={copied ? 'Link copied' : 'Copy link'}
          >
            {copied ? 'Copied!' : 'Copy link'}
          </button>
        </div>

        <div className="mt-3 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
