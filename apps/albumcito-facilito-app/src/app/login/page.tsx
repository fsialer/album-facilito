'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/lib/api';
import { TopMenu } from '@/app/components/top-menu';
import {
  mail as Mail,
  lock as Lock,
  visibility as Visibility,
  visibility_off as VisibilityOff,
} from '@/icons';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  function toggleVisibility() {
    setShowPassword((prev) => !prev);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { user } = await login({ email, password });
      router.push(`/${user.name}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Login failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-primary dark:text-white font-display antialiased selection:bg-primary selection:text-white">
      <TopMenu />
      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-neutral-900 rounded-lg shadow-lg shadow-neutral-200/70 dark:shadow-black/40 p-8 sm:p-10 transition-all duration-300">
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary dark:text-white">
                Welcome back
              </h1>
              <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                Sign in to access your sticker albums and favorites.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  className="block text-sm font-medium text-primary dark:text-neutral-200 mb-1.5"
                  htmlFor="email"
                >
                  Email <span aria-hidden="true" className="text-red-600 dark:text-red-400">
                    *
                  </span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5 pointer-events-none" />
                  <input
                    autoComplete="email"
                    className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-primary dark:text-white placeholder-neutral-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 focus:border-primary dark:focus:border-white transition-all duration-200"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    className="block text-sm font-medium text-primary dark:text-neutral-200"
                    htmlFor="password"
                  >
                    Password <span aria-hidden="true" className="text-red-600 dark:text-red-400">*</span>
                  </label>
                  <a href="#" className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-primary dark:hover:text-white transition-colors">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5 pointer-events-none" />
                  <input
                    autoComplete="current-password"
                    className="w-full pl-11 pr-11 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-primary dark:text-white placeholder-neutral-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 focus:border-primary dark:focus:border-white transition-all duration-200"
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    required
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    aria-label="Toggle password visibility"
                    aria-pressed={showPassword}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-primary dark:hover:text-white transition-colors p-1"
                    type="button"
                    onClick={toggleVisibility}
                  >
                    {showPassword ? (
                      <VisibilityOff className="w-5 h-5" />
                    ) : (
                      <Visibility className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
              <div className="pt-1">
                <button
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-primary dark:bg-white text-white dark:text-primary font-semibold text-sm shadow-sm hover:bg-neutral-800 dark:hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-white active:scale-[0.99] transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={loading}
                >
                  <span className={`hidden material-symbols-outlined text-[18px] animate-spin ${!loading ? 'hidden' : ''}`}>
                    progress_activity
                  </span>
                  <span>Sign in</span>
                </button>
              </div>
              {error && (
                <div className="hidden text-sm text-red-600 dark:text-red-400 flex items-start gap-1.5 pt-1" role="alert">
                  <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5">
                    error
                  </span>
                  <span>{error}</span>
                </div>
              )}
            </form>
            <div className="mt-8 pt-6 border-t border-neutral-100 dark:border-neutral-800 text-center">
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Don&apos;t have an account?{' '}
                <Link
                  href="/signup"
                  className="font-semibold text-primary dark:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Create account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
