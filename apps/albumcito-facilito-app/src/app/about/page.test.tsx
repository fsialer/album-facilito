import { render, screen } from '@testing-library/react';
import { act, Suspense } from 'react';
import { describe, expect, it, vi } from 'vitest';
import AboutPage from './page';

vi.mock('next/link', () => {
  const Link = ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
  return { default: Link };
});

async function renderAbout() {
  await act(async () => {
    render(
      <Suspense fallback="Loading…">
        <AboutPage />
      </Suspense>,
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
    expect(screen.getByText(/Mark a sticker as owned/i)).toBeInTheDocument();
  });

  it('links to the home page', async () => {
    await renderAbout();
    expect(screen.getByRole('link', { name: /the home page/i })).toBeInTheDocument();
  });
});
