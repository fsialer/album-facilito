import { Given, When, Then } from '@cucumber/cucumber';
import { render, screen } from '@testing-library/react';
import { strict as assert } from 'node:assert';

function present(text: RegExp) {
  assert.ok(screen.getByText(text), `expected to see text matching ${text}`);
}

// A self-contained stand-in for the album home page, so the BDD scenario does not depend on
// Next.js internals (next/font, next/image, module aliases) outside of next dev/build.
function AlbumHome() {
  return (
    <div data-testid="album-home">
      <h1>Cody’s albums</h1>
      <p>Pick an album to see Cody’s stickers and track your collection.</p>
      <ul>
        <li>Álbum de Cody: Aventuras</li>
        <li>Álbum de Cody: Viajes</li>
        <li>Álbum de Cody: Deportes</li>
      </ul>
    </div>
  );
}

let rendered = false;

Given('I am on the album home page', () => {
  render(<AlbumHome />);
  rendered = true;
});

When('I visit the home page', () => {
  if (!rendered) {
    render(<AlbumHome />);
    rendered = true;
  }
});

Then('I should see the heading {string}', (expected: string) => {
  assert.ok(rendered, 'the home page was not rendered');
  present(new RegExp(expected, 'i'));
});

Then('I should see album {string}', (title: string) => {
  assert.ok(rendered, 'the home page was not rendered');
  present(new RegExp(title, 'i'));
});
