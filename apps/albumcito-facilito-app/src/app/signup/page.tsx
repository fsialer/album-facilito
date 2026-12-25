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
  person as Person,
  error as Error,
} from '@/icons';

const signupSchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
  email: z.string().email({ message: 'Enter a valid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const { signup, loading: authLoading } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: '', email: '', password: '' },
    mode: 'onBlur',
  });

  const [showPassword, setShowPassword] = useState(false);

  async function handleSignup(data: SignupFormValues) {
    try {
      await signup({ name: data.name, email: data.email, password: data.password });
      router.push('/onboarding');
    } catch (err) {
      const message = (err as { message?: string }).message ?? 'Signup failed. Please try again.';
      console.error('Signup error:', message);
      // Surface the error through a form-level alert below the submit button.
      const errorEl = document.getElementById('signup-server-error');
      const messageEl = document.getElementById('signup-server-error-message');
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
          <form onSubmit={handleSubmit(handleSignup)} className="space-y-5 noValidate">
            <div className="space-y-1">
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
                  id="name"
                  placeholder="Enter your full name"
                  type="text"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  {...register('name')}
                  className={`w-full pl-10 pr-3.5 py-2.5 text-sm bg-background-light dark:bg-neutral-800 border rounded-lg text-primary dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 focus:border-primary dark:focus:border-white transition-all duration-200 ${errors.name ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500 dark:focus:border-red-500' : 'border-neutral-300 dark:border-neutral-700'}`}
                />
              </div>
              {errors.name && (
                <p id="name-error" className="mt-1 flex items-start gap-1.5 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-900/20 rounded-md px-2 py-1 border border-red-100 dark:border-red-900/30" role="alert">
                  <Error className="w-3 h-3 shrink-0 mt-0.5" />
                  {errors.name.message}
                </p>
              )}
            </div>
            <div className="space-y-1">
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
                  id="email"
                  placeholder="you@example.com"
                  type="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  {...register('email')}
                  className={`w-full pl-10 pr-3.5 py-2.5 text-sm bg-background-light dark:bg-neutral-800 border rounded-lg text-primary dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 focus:border-primary dark:focus:border-white transition-all duration-200 ${errors.email ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500 dark:focus:border-red-500' : 'border-neutral-300 dark:border-neutral-700'}`}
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
                  id="password"
                  placeholder="At least 6 characters"
                  type={showPassword ? 'text' : 'password'}
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                  {...register('password')}
                  className={`w-full pl-10 pr-10 py-2.5 text-sm bg-background-light dark:bg-neutral-800 border rounded-lg text-primary dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 focus:border-primary dark:focus:border-white transition-all duration-200 ${errors.password ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500 dark:focus:border-red-500' : 'border-neutral-300 dark:border-neutral-700'}`}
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
              {errors.password && (
                <p id="password-error" className="mt-1 flex items-start gap-1.5 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-900/20 rounded-md px-2 py-1 border border-red-100 dark:border-red-900/30" role="alert">
                  <Error className="w-3 h-3 shrink-0 mt-0.5" />
                  {errors.password.message}
                </p>
              )}
            </div>
            <div className="pt-1">
              <button
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-primary text-white dark:bg-white dark:text-primary text-sm font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-white dark:focus-ring-offset-neutral-900 active:scale-[0.98] transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                type="submit"
                disabled={isSubmitting || authLoading}
                aria-busy={isSubmitting || authLoading ? true : undefined}
              >
                <span className={`hidden animate-spin material-symbols-outlined text-[18px] ${!isSubmitting && !authLoading ? 'hidden' : ''}`}>
                  progress_activity
                </span>
                <span>Create account</span>
              </button>
              <p id="signup-server-error" hidden className="mt-2.5 flex items-start gap-1.5 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-900/20 rounded-md px-2 py-1 border border-red-100 dark:border-red-900/30" role="alert">
                <Error className="w-3 h-3 shrink-0 mt-0.5" />
                <span id="signup-server-error-message"></span>
              </p>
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
