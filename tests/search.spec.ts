import { test, expect } from '@playwright/test';

test('search shows matching products', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com');

  // Type into the search box
  await page.getByRole('textbox', { name: 'Search' }).fill('pliers');

  // Find the Search button, then click it
  await page.getByRole('button', { name: 'Search' }).click();

  // TODO 2: check that the heading "Searched for: pliers" is visible
  await expect(page.getByRole('heading', { name: 'Searched for: pliers' })).toBeVisible()

    // Every product name on the page
  const names = page.getByTestId('product-name');

  // There is at least one product
  await expect(names).not.toHaveCount(0);

  // No product is missing the word "pliers"
  await expect(names.filter({ hasNotText: /pliers/i })).toHaveCount(0);
  });