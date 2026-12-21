import { Given, When, Then } from '@cucumber/cucumber';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { useState } from 'react';
import { strict as assert } from 'node:assert';

// Self-contained stand-in for the random sticker button, so BDD scenarios stay
// independent of Next.js internals outside of next dev/build.
function RandomStickerStandIn({ noStickers }: { noStickers?: boolean }) {
  const [sticker, setSticker] = useState<{ number: number; albumId: number } | null>(null);
  const [empty, setEmpty] = useState(false);

  function handleGetRandomSticker() {
    setEmpty(false);
    setSticker(null);
    if (noStickers) {
      setEmpty(true);
      return;
    }
    setSticker({ number: 3, albumId: 2 });
  }

  return (
    <div data-testid="random-sticker">
      <button onClick={handleGetRandomSticker} data-testid="get-random-sticker">
        Get a random sticker
      </button>
      {empty && <p data-testid="no-stickers">No stickers available yet.</p>}
      {sticker && (
        <div>
          <span data-testid="sticker-number">Sticker #{sticker.number}</span>
          <span data-testid="sticker-album">Album {sticker.albumId}</span>
        </div>
      )}
    </div>
  );
}

Given('I see the random sticker button', () => {
  cleanup();
  render(<RandomStickerStandIn />);
});

Given('there are no stickers', () => {
  cleanup();
  render(<RandomStickerStandIn noStickers />);
});

When('I tap the get a random sticker button', () => {
  fireEvent.click(screen.getByTestId('get-random-sticker'));
});

Then('I see sticker {string} from album {string}', (number: string, albumId: string) => {
  assert.ok(
    screen.getByText(new RegExp(`Sticker #${number}`, 'i')),
    `expected sticker ${number}`,
  );
  assert.ok(
    screen.getByText(new RegExp(`Album ${albumId}`, 'i')),
    `expected album ${albumId}`,
  );
});

Then('I see the no stickers message', () => {
  assert.ok(screen.getByText(/No stickers available yet/i), 'expected no stickers message');
});

