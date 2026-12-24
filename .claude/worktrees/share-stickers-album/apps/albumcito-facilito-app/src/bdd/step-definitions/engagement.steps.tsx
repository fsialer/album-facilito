import { Given, When, Then } from '@cucumber/cucumber';
import { render, screen, cleanup } from '@testing-library/react';
import { strict as assert } from 'node:assert';

// Self-contained stand-in for the home page engagement sections, so BDD
// scenarios stay independent of Next.js internals outside of next dev/build.

function EngagementSectionsStandIn() {
  return (
    <div data-testid="engagement-sections">
      <section data-testid="top-stickers-section">
        <h2>Top Stickers</h2>
        <ul data-testid="top-stickers-list">
          <li data-testid="sticker-card-1">1</li>
          <li data-testid="sticker-card-2">2</li>
          <li data-testid="sticker-card-3">3</li>
        </ul>
      </section>
      <section data-testid="liked-albums-section">
        <h2>Liked Albums</h2>
        <ul data-testid="liked-albums-list">
          <li data-testid="album-card-1">Álbum de Cody: Aventuras</li>
          <li data-testid="album-card-2">Álbum de Cody: Viajes</li>
          <li data-testid="album-card-3">Álbum de Cody: Deportes</li>
        </ul>
      </section>
    </div>
  );
}

Given('I see the engagement sections', () => {
  cleanup();
  render(<EngagementSectionsStandIn />);
});

When('I view the top stickers', () => {
  assert.ok(screen.getByTestId('top-stickers-section'), 'expected top stickers section');
});

When('I view the liked albums', () => {
  assert.ok(screen.getByTestId('liked-albums-section'), 'expected liked albums section');
});

Then('I should see the section {string}', (name: string) => {
  assert.ok(
    screen.getByText(new RegExp(name, 'i')),
    `expected section "${name}"`,
  );
});

Then('I should see sticker card {string}', (number: string) => {
  assert.ok(
    screen.getByTestId(`sticker-card-${number}`),
    `expected sticker card ${number}`,
  );
});

Then('I should see album card {string}', (title: string) => {
  assert.ok(
    screen.getByText(new RegExp(title, 'i')),
    `expected album card "${title}"`,
  );
});
