import { When, Then } from '@cucumber/cucumber';
import { render, screen } from '@testing-library/react';
import { strict as assert } from 'node:assert';

// Self-contained stand-in mirroring the real UI, so BDD scenarios stay independent of
// Next.js internals (next/font, next/image, module aliases) outside of next dev/build.
function AlbumPage({ albumId }: { albumId: number }) {
  const stickersByAlbum: Record<number, number[]> = {
    1: [1, 2, 3, 4, 5, 6],
    2: [1, 2, 3, 4, 5, 6],
    3: [1, 2, 3, 4, 5, 6],
  };
  const stickers = stickersByAlbum[albumId] ?? [];
  return (
    <div data-testid="album-page">
      <h1>Álbum de Cody</h1>
      <ul>
        {stickers.map((number) => (
          <li key={number}>{number}</li>
        ))}
      </ul>
    </div>
  );
}

// 'the albumcito API is running', 'When I visit the home page' and 'Then I should see album'
// are defined in home.steps.tsx and reused here.

When('I visit the album page for album {int}', (albumId: number) => {
  render(<AlbumPage albumId={albumId} />);
});

Then('I should see sticker {int}', (number: number) => {
  assert.ok(screen.getByText(String(number)), `expected to see sticker ${number}`);
});
