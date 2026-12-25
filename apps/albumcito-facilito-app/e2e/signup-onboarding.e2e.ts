import { test, expect } from '@playwright/test';

test.describe('Signup → onboarding → dashboard flow', () => {
  // Unique credentials per run so the in-memory backend store does not collide.
  const name = `E2E User ${Date.now()}`;
  const email = `user${Date.now()}@example.com`;
  const password = 'secret123';

  test('creates an account, adds a first sticker during onboarding, and shows it on the dashboard', async ({
    page,
  }) => {
    // 1. Sign up
    await page.goto('/signup');
    await expect(page).toHaveURL('/signup');
    await expect(page.locator('h1')).toContainText('Create account');

    await page.fill('input[id="name"]', name);
    await page.fill('input[id="email"]', email);
    await page.fill('input[id="password"]', password);
    await page.click('button:has-text("Create account")');

    // 2. Onboarding — pick the first starter sticker
    await expect(page).toHaveURL('/onboarding');
    await expect(page.locator('h1')).toContainText('Pick your first sticker');

    const stickerButtons = page
      .locator('button')
      .filter({ hasText: /Sticker #\d+/ });
    await expect(stickerButtons.first()).toBeVisible();

    const stickerText = (await stickerButtons.first().textContent()) ?? '';
    const stickerNumber = stickerText.match(/Sticker #(\d+)/)?.[1];
    expect(stickerNumber).not.toBeNull();

    await stickerButtons.first().click();
    await expect(page.locator('h2')).toContainText('Sticker added!');

    // 3. Dashboard — user redirected to /[username] and sees the owned sticker
    await expect(page).toHaveURL(`/${encodeURIComponent(name)}`);
    await expect(page.locator('h1')).toContainText('Dashboard');
    await expect(page.getByText(`Welcome, ${name}!`)).toBeVisible();
    expect(stickerNumber).not.toBeNull();
    // The chosen sticker is rendered inside the owned-stickers grid.
    await expect(
      page.locator('article').filter({ hasText: `Sticker #${stickerNumber}` }),
    ).toBeVisible();
    await expect(
      page.locator('article').filter({ hasText: `Sticker #${stickerNumber}` }).locator('text=Collected'),
    ).toBeVisible();
  });
});
