'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { isAuthenticated, logout } from '@/lib/api';

export function AuthNav() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    isAuthenticated().then(setAuthenticated);
  }, []);

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  if (authenticated === null) {
    return null;
  }

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-background border-b border-zinc-200 dark:border-zinc-800 dark:bg-black">
      <div className="flex items-center gap-4">
        {authenticated ? (
          <>
            <span className="text-sm font-medium text-foreground">Signed in</span>
            <button
              onClick={handleLogout}
              className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 underline"
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="ml-4 text-sm text-zinc-900 font-medium hover:text-zinc-700 dark:text-zinc-100 dark:hover:text-zinc-200 underline"
            >
              Sign up
            </Link>
          </>
        )}
      </div>
      <Link
        href="/about"
        className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 underline"
      >
        About
      </Link>
    </nav>
  );
}
