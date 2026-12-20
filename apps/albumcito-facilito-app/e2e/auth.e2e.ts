import { test, expect } from '@playwright/test';

test.describe('Auth flow', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page at the start of each test
    await page.goto('/login');
  });

  test('signup redirects to login, login redirects to dashboard, dashboard shows username', async ({
    page,
  }) => {
    // Use a unique email per test run to avoid conflicts
    const email = `user${Date.now()}@example.com`;
    const name = 'E2E User';

    // 1. Navigate to signup page
    await page.click('a:has-text("Sign up")');
    await expect(page).toHaveURL('/signup');
    await expect(page.locator('h1')).toContainText('Create account');

    // 2. Fill in signup form
    await page.fill('input[placeholder="Your name"]', name);
    await page.fill('input[placeholder="you@example.com"]', email);
    await page.fill('input[placeholder="••••••••"]', 'secret123');

    // 3. Submit signup
    await page.click('button:has-text("Create account")');

    // 4. Expect redirect to login page
    await expect(page).toHaveURL('/login');

    // 5. Fill in login form
    await page.fill('input[placeholder="you@example.com"]', email);
    await page.fill('input[placeholder="••••••••"]', 'secret123');

    // 6. Submit login
    await page.click('button:has-text("Sign in")');

    // 7. Expect redirect to dashboard /<name>
    await expect(page).toHaveURL(`/E2E%20User`);
    await expect(page.locator('h1')).toContainText('Dashboard');
    await expect(page.locator('p')).toContainText('Welcome, E2E User!');

    // 8. Log out and expect redirect back to login
    await page.click('button:has-text("Log out")');
    await expect(page).toHaveURL('/login');
  });

  test('invalid login shows error message', async ({ page }) => {
    await page.fill('input[placeholder="you@example.com"]', 'nonexistent@example.com');
    await page.fill('input[placeholder="••••••••"]', 'wrongpassword');
    await page.click('button:has-text("Sign in")');

    await expect(page.locator('[data-testid="login-error"]')).toContainText(
      'Invalid email or password',
    );
  });

  test('accessing dashboard without login redirects to login', async ({ page }) => {
    await page.goto('/E2E%20User');
    await expect(page).toHaveURL('/login');
  });
});
