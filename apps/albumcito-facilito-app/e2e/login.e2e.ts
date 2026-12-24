import { test, expect } from '@playwright/test';

test.describe('Login page', () => {
  const email = `user${Date.now()}@example.com`;
  const password = 'secret123';

  test.beforeEach(async ({ page }) => {
    // Register an account first so login credentials exist.
    await page.goto('/signup');
    await page.fill('input[type="text"]', 'E2E User');
    await page.fill('input[type="email"]', email);
    await page.fill('input[type="password"]', password);
    await page.click('button:has-text("Create account")');
    await expect(page).toHaveURL('/onboarding');
    // Complete onboarding so we land on the dashboard.
    await page.click('li:has-text("1")');
    await expect(page).toHaveURL('/E2E%20User');
    await page.click('button:has-text("Log out")');
    await expect(page).toHaveURL('/login');
  });

  test('renders the login form', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Welcome back');
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
  });

  test('logs in with valid credentials and redirects to the dashboard', async ({
    page,
  }) => {
    await page.fill('input[type="email"]', email);
    await page.fill('input[type="password"]', password);
    await page.click('button:has-text("Sign in")');
    await expect(page).toHaveURL('/E2E%20User');
    await expect(page.locator('h1')).toContainText('Dashboard');
    await expect(page.locator('p')).toContainText('Welcome, E2E User!');
  });

  test('shows an error message with invalid credentials', async ({ page }) => {
    await page.fill('input[type="email"]', 'unknown@example.com');
    await page.fill('input[type="password"]', 'wrong');
    await page.click('button:has-text("Sign in")');
    await expect(page).toHaveURL('/login');
    await expect(
      page.locator('text=Login failed. Please try again.'),
    ).toBeVisible();
  });

  test('links to the sign up page', async ({ page }) => {
    await page.click('text=Sign up');
    await expect(page).toHaveURL('/signup');
    await expect(page.locator('h1')).toContainText('Create account');
  });
});
