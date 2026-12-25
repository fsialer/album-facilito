'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/app/components/auth-provider';
import { TopMenu } from '@/app/components/top-menu';
import {
  mail as Mail,
  lock as Lock,
  visibility as Visibility,
  visibility_off as VisibilityOff,
  error as Error,
} from '@/icons';

const loginSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email address' }),
  password: z.string().min(1, { message: 'Password is required' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { login, loading: authLoading } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onBlur',
  });

  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin(data: LoginFormValues) {
    try {
      const user = await login({ email: data.email, password: data.password });
      router.push(`/${encodeURIComponent(user.name)}`);
    } catch (err) {
      const message = (err as { message?: string }).message ?? 'Login failed. Please try again.';
      console.error('Login error:', message);
      const errorEl = document.getElementById('login-server-error');
      const messageEl = document.getElementById('login-server-error-message');
      if (errorEl && messageEl) {
        errorEl.hidden = false;
        messageEl.textContent = message;
      }
    }
  }

  function toggleVisibility() {
    setShowPassword((prev) => !prev);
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
            <form onSubmit={handleSubmit(handleLogin)} className="space-y-5 noValidate">
              <div className="space-y-1">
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
                    className={`w-full pl-11 pr-4 py-2.5 rounded-lg border bg-white dark:bg-neutral-800 text-primary dark:text-white placeholder-neutral-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 focus:border-primary dark:focus:border-white transition-all duration-200 ${errors.email ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500 dark:focus:border-red-500' : 'border-neutral-300 dark:border-neutral-700'}`}
                    id="email"
                    placeholder="you@example.com"
                    type="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    {...register('email')}
                  />
                </div>
                {errors.email && (
                  <p id="email-error" className="mt-1 flex items-start gap-1.5 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-900/20 rounded-md px-2 py-1 border border-red-100 dark:border-red-900/30" role="alert">
                    <Error className="w-3 h-3 shrink-0 mt-0.5" />
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    className="block text-sm font-medium text-primary dark:text-neutral-200"
                    htmlFor="password"
                  >
                    Password <span aria-hidden="true" className="text-red-600 dark:text-red-400">*</span>
                  </label>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5 pointer-events-none" />
                  <input
                    autoComplete="current-password"
                    className={`w-full pl-11 pr-11 py-2.5 rounded-lg border bg-white dark:bg-neutral-800 text-primary dark:text-white placeholder-neutral-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 focus:border-primary dark:focus:border-white transition-all duration-200 ${errors.password ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500 dark:focus:border-red-500' : 'border-neutral-300 dark:border-neutral-700'}`}
                    id="password"
                    placeholder="••••••••"
                    type={showPassword ? 'text' : 'password'}
                    aria-invalid={!!errors.password}
                    aria-describedby={errors.password ? 'password-error' : undefined}
                    {...register('password')}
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
                {errors.password && (
                  <p id="password-error" className="mt-1 flex items-start gap-1.5 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-900/20 rounded-md px-2 py-1 border border-red-100 dark:border-red-900/30" role="alert">
                    <Error className="w-3 h-3 shrink-0 mt-0.5" />
                    {errors.password.message}
                  </p>
                )}
              </div>
              <div className="pt-1">
                <button
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-primary dark:bg-white text-white dark:text-primary font-semibold text-sm shadow-sm hover:bg-neutral-800 dark:hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-white active:scale-[0.99] transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={isSubmitting || authLoading}
                  aria-busy={isSubmitting || authLoading ? true : undefined}
                >
                  <span className={`hidden material-symbols-outlined text-[18px] animate-spin ${!isSubmitting && !authLoading ? 'hidden' : ''}`}>
                    progress_activity
                  </span>
                  <span>Sign in</span>
                </button>
                <p id="login-server-error" hidden className="mt-2.5 flex items-start gap-1.5 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-900/20 rounded-md px-2 py-1 border border-red-100 dark:border-red-900/30" role="alert">
                  <Error className="w-3 h-3 shrink-0 mt-0.5" />
                  <span id="login-server-error-message"></span>
                </p>
              </div>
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
