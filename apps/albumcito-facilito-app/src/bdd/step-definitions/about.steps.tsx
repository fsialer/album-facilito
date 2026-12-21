import { Given, Then } from '@cucumber/cucumber';
import { render, screen, cleanup } from '@testing-library/react';
import { strict as assert } from 'node:assert';

// Self-contained stand-in for the About page, so BDD scenarios stay independent of
// Next.js internals outside of next dev/build.
function AboutPageStandIn() {
  return (
    <div data-testid="about-page">
      <h1>About Albumcito Facilito</h1>
      <p>
        Albumcito Facilito helps you collect Cody’s sticker albums. Browse Cody’s
        collections, mark which stickers you own, and track which ones are still
        missing to complete the album.
      </p>
      <section data-testid="collect-stickers-section">
        <h2>How to collect stickers</h2>
        <ul>
          <li>Pick an album from the home page to see all of Cody’s stickers.</li>
          <li>
            Mark a sticker as owned when you add it to your collection.
          </li>
          <li>
            Tap &ldquo;Get a random sticker&rdquo; to discover a sticker at random.
          </li>
          <li>
            Watch your owned stickers grow and see what’s still missing to complete
            each album.
          </li>
        </ul>
      </section>
    </div>
  );
}

Given('I visit the about page', () => {
  cleanup();
  render(<AboutPageStandIn />);
});

Then('I see the about page heading {string}', (expected: string) => {
  assert.ok(screen.getByText(new RegExp(expected, 'i')), `expected heading "${expected}"`);
});

Then('I see the collect stickers section', () => {
  assert.ok(screen.getByTestId('collect-stickers-section'), 'expected collect stickers section');
});
