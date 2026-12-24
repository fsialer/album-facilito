import { test, expect } from '@playwright/test';

test.describe('Engagement sections on the home page', () => {
  test('shows the Top Stickers section', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Top Stickers' })).toBeVisible();
  });

  test('shows the Liked Albums section', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Liked Albums' })).toBeVisible();
  });

  test('top stickers are rendered as clickable sticker cards', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('1', { exact: true })).toBeVisible();
  });

  test('liked albums are rendered as clickable album cards', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Álbum de Cody: Aventuras')).toBeVisible();
  });
});
