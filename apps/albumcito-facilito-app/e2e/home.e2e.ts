import { test, expect } from '@playwright/test';

test.describe('Home page — browse Cody’s albums', () => {
  test('renders the home page heading and album list', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/');
    await expect(page.locator('h1')).toContainText("Cody's albums");

    // The home page lists Cody's albums as clickable cards.
    await expect(page.locator('text=Álbum de Cody: Aventuras')).toBeVisible();
    await expect(page.locator('text=Álbum de Cody: Viajes')).toBeVisible();
    await expect(page.locator('text=Álbum de Cody: Deportes')).toBeVisible();
  });

  test('clicking an album card navigates to the album page', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Álbum de Cody: Aventuras');
    await expect(page.locator('h1')).toContainText('Aventuras');
  });

  test('random sticker button is present on the home page', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Get a random sticker' })).toBeVisible();
  });
});
