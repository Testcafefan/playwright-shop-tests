import { test, expect } from '@playwright/test';

  test('search shows matching products', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com');

  // Wait for the first product list, so it can't replace the search results later
  const names = page.getByTestId('product-name');
  await expect(names).not.toHaveCount(0);

  await page.getByRole('textbox', { name: 'Search' }).fill('pliers');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('heading', { name: 'Searched for: pliers' })).toBeVisible();

  // There are results, and every one is pliers
  await expect(names).not.toHaveCount(0);
  await expect(names.filter({ hasNotText: /pliers/i })).toHaveCount(0);
});