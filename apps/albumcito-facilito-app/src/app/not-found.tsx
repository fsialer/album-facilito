import Link from 'next/link';
import { arrow_back_ios_new as ArrowBackIosNew } from '@/icons';

export const metadata = {
  title: 'Not Found — Albumcito Facilito',
  noindex: true,
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white p-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mx-auto mb-6 text-neutral-400 dark:text-neutral-500">
          <span className="material-symbols-outlined text-[40px]">block</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary dark:text-white mb-2">
          Page not found
        </h1>
        <p className="text-base text-neutral-600 dark:text-neutral-400 mb-8">
          The page you&rsquo;re looking for doesn&rsquo;t exist.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-lg bg-primary text-white dark:bg-white dark:text-primary hover:opacity-90 transition-opacity duration-200 active:scale-95"
        >
          <ArrowBackIosNew className="w-4 h-4" />
          <span>Back to home</span>
        </Link>
      </div>
    </div>
  );
}
