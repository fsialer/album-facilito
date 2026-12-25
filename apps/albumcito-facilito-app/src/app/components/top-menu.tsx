'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/app/components/auth-provider';
import {
  collections_bookmark as CollectionsBookmark,
  logout as LogoutIcon,
  favorite as Favorite,
  dark_mode as DarkMode,
} from '@/icons';

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/popular-stickers', label: 'Popular Stickers' },
  { href: '/about', label: 'About' },
] as const;

export function TopMenu() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, user, logout, loading } = useAuth();

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href));

  // Mirror Footer: render nothing while auth state is unknown to avoid a flash
  // of the wrong links before the API resolves.
  if (loading) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-primary dark:text-white active:scale-95 transition-transform duration-150"
        >
          <CollectionsBookmark className="w-5 h-5" />
          <span>Albumcito Facilito</span>
        </Link>
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                'text-sm font-medium transition-colors duration-200 active:scale-95' +
                (isActive(link.href)
                  ? ' font-bold text-primary dark:text-white border-b-2 border-primary dark:border-white pb-1'
                  : ' text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white')
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden sm:inline text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Signed in as {user?.name ?? 'user'}
              </span>
              <button
                onClick={() => {
                  void logout();
                  router.push('/login');
                }}
                aria-label="Log out"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold text-neutral-700 hover:text-primary hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-800 transition-colors duration-200 active:scale-95"
              >
                <LogoutIcon className="text-base" />
                <span>Log out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-neutral-700 hover:text-primary hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-800 transition-colors duration-200 active:scale-95"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-white dark:bg-white dark:text-primary hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors duration-200 active:scale-95"
              >
                Sign up
              </Link>
            </>
          )}
          <button
            aria-label="Favorites"
            className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors duration-200 active:scale-95"
            type="button"
          >
            <Favorite className="w-6 h-6 block" />
          </button>
          <button
            aria-label="Toggle dark mode"
            className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors duration-200 active:scale-95"
            type="button"
          >
            <DarkMode className="text-xl block" id="theme-icon" />
          </button>
          <button
            aria-label="Open menu"
            className="md:hidden p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors duration-200 active:scale-95"
            type="button"
          >
            <span className="material-symbols-outlined text-xl block">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
