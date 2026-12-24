import { test, expect } from '@playwright/test';

test.describe('Onboarding flow — add a sticker during signup', () => {
  // Use a unique email per test run to avoid conflicts with the in-memory store.
  const email = `user${Date.now()}@example.com`;
  void email;
  const name = 'E2E User';

  test('signup redirects to onboarding, add a sticker, dashboard shows it owned', async ({
    page,
  }) => {
    // 1. Navigate to signup page
    await page.goto('/signup');
    await expect(page).toHaveURL('/signup');
    await expect(page.locator('h1')).toContainText('Create account');

    // 3. Submit signup -> redirects to /onboarding (not /login)
    await page.click('button:has-text("Create account")');
    await expect(page).toHaveURL('/onboarding');
    await expect(page.locator('h1')).toContainText("Pick your first sticker");

    // 4. Add the first sticker to the collection
    await page.click('li:has-text("1")');
    await expect(page.locator('h1')).toContainText('Sticker added!');

    // 5. Redirected to dashboard showing the sticker as owned
    await expect(page).toHaveURL(`/${encodeURIComponent(name)}`);
    await expect(page.locator('h1')).toContainText('Dashboard');
    await expect(page.locator('p')).toContainText('Welcome, E2E User!');
    await expect(page.locator('p')).toContainText('You own 1 sticker(s).');

    // 6. Log out and expect redirect back to login
    await page.click('button:has-text("Log out")');
    await expect(page).toHaveURL('/login');
  });
});
