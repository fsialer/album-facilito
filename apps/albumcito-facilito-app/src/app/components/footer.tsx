'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, logout } from '@/lib/api';
import { collections_bookmark as CollectionsBookmark } from '@/icons';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/popular-stickers', label: 'Popular Stickers' },
  { href: '/about', label: 'About' },
] as const;

export function Footer() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    isAuthenticated().then(setAuthenticated);
  }, []);

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  // Mirror TopMenu: render nothing while auth state is unknown to avoid a flash
  // of the wrong links before the API resolves.
  if (authenticated === null) {
    return null;
  }

  return (
    <footer className="w-full bg-background-light dark:bg-background-dark border-t border-neutral-200 dark:border-neutral-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:items-start sm:justify-start">
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-sm font-extrabold tracking-tight text-primary dark:text-white"
          >
            <CollectionsBookmark className="w-4 h-4" />
            <span>Albumcito Facilito</span>
          </Link>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            © 2026 Albumcito Facilito. All rights reserved.
          </p>
        </div>
        <nav aria-label="Footer Navigation" className="flex items-center gap-4 sm:gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white transition-colors duration-200 active:scale-95"
            >
              {link.label}
            </Link>
          ))}
          {authenticated ? (
            <button
              onClick={handleLogout}
              aria-label="Log out"
              className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white transition-colors duration-200 active:scale-95"
            >
              Log out
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white transition-colors duration-200 active:scale-95"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="text-sm font-medium text-primary dark:text-white hover:opacity-90 transition-opacity duration-200 active:scale-95"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </footer>
  );
}
