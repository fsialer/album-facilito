import { test, expect } from '@playwright/test';

test.describe('Popular stickers page', () => {
  test('renders the popular stickers heading', async ({ page }) => {
    await page.goto('/popular-stickers');
    await expect(page.locator('h1')).toContainText('Popular Stickers');
  });

  test('shows a "no popular stickers" message when the list is empty', async ({ page }) => {
    await page.goto('/popular-stickers');
    await expect(
      page.locator('text=No popular stickers yet.'),
    ).toBeVisible();
  });

  test('back to home link navigates to the home page', async ({ page }) => {
    await page.goto('/popular-stickers');
    await page.click('text=← Back to Home');
    await expect(page).toHaveURL('/');
  });
});
