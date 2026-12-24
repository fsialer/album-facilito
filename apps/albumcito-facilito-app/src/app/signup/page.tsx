'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signup } from '@/lib/api';
import { TopMenu } from '@/app/components/top-menu';
import {
  mail as Mail,
  lock as Lock,
  visibility as Visibility,
  visibility_off as VisibilityOff,
  person as Person,
} from '@/icons';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup({ name, email, password });
      router.push('/onboarding');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Signup failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  function toggleVisibility() {
    setShowPassword((prev) => !prev);
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-primary dark:text-neutral-100 font-display min-h-screen flex flex-col antialiased selection:bg-primary selection:text-white dark:selection:bg-white dark:selection:text-primary transition-colors duration-200">
      <TopMenu />
      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-white dark:bg-neutral-900 rounded-lg shadow-md border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-8 transition-all duration-200">
          <div className="mb-6 text-center sm:text-left">
            <h1 className="text-2xl font-bold tracking-tight text-primary dark:text-white">
              Create account
            </h1>
            <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
              Start collecting and organizing your favorite stickers.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                className="block text-sm font-medium text-primary dark:text-neutral-200 mb-1.5"
                htmlFor="name"
              >
                Name <span aria-hidden="true" className="text-red-600 dark:text-red-400">*</span>
              </label>
              <div className="relative">
                <Person className="text-[18px] text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none w-[18px] h-[18px]" />
                <input
                  autoComplete="name"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-background-light dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-lg text-primary dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 focus:border-primary dark:focus:border-white transition-all duration-200"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label
                className="block text-sm font-medium text-primary dark:text-neutral-200 mb-1.5"
                htmlFor="email"
              >
                Email <span aria-hidden="true" className="text-red-600 dark:text-red-400">*</span>
              </label>
              <div className="relative">
                <Mail className="text-[18px] text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none w-[18px] h-[18px]" />
                <input
                  autoComplete="email"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-background-light dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-lg text-primary dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 focus:border-primary dark:focus:border-white transition-all duration-200"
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
              <label
                className="block text-sm font-medium text-primary dark:text-neutral-200 mb-1.5"
                htmlFor="password"
              >
                Password <span aria-hidden="true" className="text-red-600 dark:text-red-400">*</span>
              </label>
              <div className="relative">
                <Lock className="text-[18px] text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none w-[18px] h-[18px]" />
                <input
                  autoComplete="new-password"
                  className="w-full pl-10 pr-10 py-2.5 text-sm bg-background-light dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-lg text-primary dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 focus:border-primary dark:focus:border-white transition-all duration-200"
                  id="password"
                  name="password"
                  minLength={6}
                  placeholder="At least 6 characters"
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  aria-label="Toggle password visibility"
                  aria-pressed={showPassword}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-neutral-400 hover:text-primary dark:hover:text-white transition-colors duration-150"
                  type="button"
                  onClick={toggleVisibility}
                >
                  {showPassword ? (
                    <VisibilityOff className="text-[18px] block w-[18px] h-[18px]" />
                  ) : (
                    <Visibility className="text-[18px] block w-[18px] h-[18px]" />
                  )}
                </button>
              </div>
            </div>
            <div className="pt-1">
              <button
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-primary text-white dark:bg-white dark:text-primary text-sm font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-white dark:focus-ring-offset-neutral-900 active:scale-[0.98] transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                type="submit"
                disabled={loading}
              >
                <span className={`hidden animate-spin material-symbols-outlined text-[18px] ${!loading ? 'hidden' : ''}`}>
                  progress_activity
                </span>
                <span>Create account</span>
              </button>
              {error && (
                <p className="hidden mt-2.5 text-xs font-medium text-red-600 dark:text-red-400 text-center" role="alert">
                  {error}
                </p>
              )}
            </div>
          </form>
          <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-neutral-800 text-center">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-semibold text-primary dark:text-white hover:underline underline-offset-4 transition-colors duration-150"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
