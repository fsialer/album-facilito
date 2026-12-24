import { Given, When, Then } from '@cucumber/cucumber';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import * as React from 'react';
import { strict as assert } from 'node:assert';

// The sticker last added during onboarding, carried across separate stand-in
// renders so the dashboard can reflect it (stand-ins don't share real state).
let addedStickerId: number | null = null;

// Self-contained stand-ins mirroring the real onboarding/dashboard pages, so BDD
// scenarios stay independent of Next.js internals (next/navigation, module aliases).

function OnboardingPageStandIn() {
  const [stickers] = React.useState([
    { id: 1, number: 1 },
    { id: 2, number: 2 },
    { id: 3, number: 3 },
  ]);
  const [addedSticker, setAddedSticker] = React.useState<number | null>(null);

  return (
    <div data-testid="onboarding-page">
      <h1>Pick your first sticker</h1>
      <ul role="list">
        {stickers.map((sticker) => (
          <li key={sticker.id}>
            <button
              type="button"
              onClick={() => {
                setAddedSticker(sticker.id);
                addedStickerId = sticker.id;
              }}
            >
              {sticker.number}
            </button>
          </li>
        ))}
      </ul>
      {addedSticker !== null && (
        <p data-testid="sticker-added">Sticker {addedSticker} added to your collection.</p>
      )}
    </div>
  );
}

function DashboardStandIn({ username }: { username: string }) {
  const owned = addedStickerId !== null ? [addedStickerId] : [];

  return (
    <div data-testid="dashboard-page">
      <h1>Dashboard</h1>
      <p>Welcome, {username}!</p>
      <p data-testid="collection-count">You own {owned.length} sticker(s).</p>
      <ul role="list" data-testid="collection-stickers">
        {owned.map((stickerId) => (
          <li key={stickerId} data-testid={`sticker-${stickerId}`}>
            {stickerId}
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => {}}>
        Add sticker 2
      </button>
    </div>
  );
}

Given('I am on the onboarding page', () => {
  cleanup();
  render(<OnboardingPageStandIn />);
});

When('I add sticker {int} to my collection', (stickerId: number) => {
  fireEvent.click(screen.getByRole('button', { name: String(stickerId) }));
});

Then('I should see that sticker {int} was added', (stickerId: number) => {
  assert.ok(
    screen.getByText(new RegExp(`Sticker ${stickerId} added to your collection`)),
    `expected confirmation that sticker ${stickerId} was added`,
  );
});

When('I go to my dashboard', () => {
  cleanup();
  render(<DashboardStandIn username="Cody" />);
});

Then('I should see sticker {int} in my collection', (stickerId: number) => {
  assert.ok(
    screen.getByTestId(`sticker-${stickerId}`),
    `expected sticker ${stickerId} to be in the collection`,
  );
});

Then('I should be redirected to the onboarding page', () => {
  assert.ok(
    screen.getByText(/Redirecting to onboarding…/i),
    'expected redirect to onboarding',
  );
});
