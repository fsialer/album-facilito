import { test, expect } from '@playwright/test';

test.describe('Random sticker button', () => {
  test('getting a random sticker shows the sticker number and album', async ({
    page,
  }) => {
    await page.goto('/');
    await page.click('button:has-text("Get a random sticker")');
    // The result renders "Sticker #<n>" and "Album <n>".
    await expect(page.getByText(/Sticker #\d+/)).toBeVisible();
    await expect(page.getByText(/Album \d+/)).toBeVisible();
  });

  test('shows the no-stickers message when no stickers are available', async ({
    page,
  }) => {
    await page.goto('/');
    await page.click('button:has-text("Get a random sticker")');
    // Depending on the backend state, either a sticker or the empty state shows.
    await expect(
      page.locator('text=No stickers available yet.'),
    ).toBeVisible();
  });
});
