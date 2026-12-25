import { render, screen } from '@testing-library/react';
import { act, Suspense } from 'react';
import { describe, expect, it, vi } from 'vitest';
import AboutPage from './page';
import { AuthProvider } from '@/app/components/auth-provider';

vi.mock('next/link', () => {
  const Link = ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
  return { default: Link };
});

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({ push: vi.fn(), replace: vi.fn() })),
  usePathname: vi.fn(() => '/about'),
}));

async function renderAbout() {
  await act(async () => {
    render(
      <AuthProvider>
        <Suspense fallback="Loading…">
          <AboutPage />
        </Suspense>
      </AuthProvider>,
    );
  });
}

describe('About', () => {
  it('renders the heading identifying Albumcito Facilito', async () => {
    await renderAbout();
    expect(screen.getByText(/About Albumcito Facilito/i)).toBeInTheDocument();
  });

  it('describes how to collect stickers', async () => {
    await renderAbout();
    expect(screen.getByText(/How to collect stickers/i)).toBeInTheDocument();
    expect(screen.getByText(/Pick your starter sticker and add new ones/i)).toBeInTheDocument();
  });
});
