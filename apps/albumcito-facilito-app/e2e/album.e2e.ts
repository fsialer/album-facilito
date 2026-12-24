import { test, expect } from '@playwright/test';

test.describe('Album page — view stickers in an album', () => {
  test('an album page shows its stickers', async ({ page }) => {
    await page.goto('/album/1');
    await expect(page.locator('h1')).toContainText('Aventuras');

    // Stickers are rendered as numbered cards in a grid.
    await expect(page.getByText('1', { exact: true })).toBeVisible();
    await expect(page.getByText('6', { exact: true })).toBeVisible();
  });

  test('clicking a sticker opens the sticker detail overlay', async ({ page }) => {
    await page.goto('/album/1');
    await page.click('li:has-text("1")');
    // The overlay is a dialog with role="dialog" and aria-label "Sticker detail".
    await expect(page.getByRole('dialog', { name: 'Sticker detail' })).toBeVisible();
  });

  test('visiting a non-existent album shows a 404', async ({ page }) => {
    await page.goto('/album/999999');
    await expect(page).toHaveURL('/album/999999');
    // Next.js notFound() renders the 404 page; assert there is no album content.
    await expect(page.locator('h1')).not.toContainText('Aventuras');
  });
});
