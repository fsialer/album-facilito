import { test, expect } from '@playwright/test';

test.describe('About page', () => {
  test('renders the about page heading', async ({ page }) => {
    await page.goto('/about');
    await expect(page.locator('h1')).toContainText('About Albumcito Facilito');
  });

  test('shows the how-to-collect-stickers section', async ({ page }) => {
    await page.goto('/about');
    await expect(page.getByRole('heading', { name: 'How to collect stickers' })).toBeVisible();
    await expect(page.locator('text=Pick an album from the home page')).toBeVisible();
  });

  test('links back to the home page', async ({ page }) => {
    await page.goto('/about');
    await page.click('text=the home page');
    await expect(page).toHaveURL('/');
    await expect(page.locator('h1')).toContainText("Cody's albums");
  });
});
