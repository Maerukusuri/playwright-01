import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect the page title to contain "Playwright"
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Check that the GitHub icon is visible
  await expect(page.getByRole('link', { name: 'GitHub repository' })).toBeVisible();

  // Check that the footer is visible
  await expect(page.getByRole('contentinfo')).toBeVisible();

  // Click the "Get started" link
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expect the page to have a heading with the name "Installation"
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
