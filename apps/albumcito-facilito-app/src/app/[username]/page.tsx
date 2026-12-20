'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { me, logout, isAuthenticated } from '@/lib/api';

export default function DashboardPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    params.then(({ username: paramUsername }) => {
      setUsername(paramUsername);
    });

    async function checkAuth() {
      const ok = await isAuthenticated();
      if (!ok) {
        router.push('/login');
      } else {
        try {
          const user = await me();
          if (user.name !== username) {
            router.push(`/${user.name}`);
          }
        } catch {
          router.push('/login');
        }
      }
      setLoading(false);
    }

    checkAuth();
  }, [params, router, username]);

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  if (loading) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <p className="text-lg text-zinc-600 dark:text-zinc-400">Loading…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black sm:px-20">
        <div className="flex flex-col items-center gap-6 text-center w-full">
          <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
            Dashboard
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Welcome, {username}!
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Your Cody sticker collection starts here.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="rounded-xl bg-zinc-900 px-6 py-2 text-white font-medium hover:bg-zinc-800 transition-colors dark:bg-white dark:text-black dark:hover:bg-zinc-100"
        >
          Log out
        </button>
      </main>
    </div>
  );
}
