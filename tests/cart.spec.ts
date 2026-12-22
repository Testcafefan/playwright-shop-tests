import { test, expect } from '@playwright/test';

test('adding a product updates the cart', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com');

  // Open the product page
  //await page.getByRole('heading', { name: 'Bolt Cutters' }).click();

    // Open the first product that is in stock
  const inStock = page
    .getByRole('link')                                         // all links
    .filter({ has: page.getByTestId('product-name') })         // only product cards
    .filter({ hasNotText: 'Out of stock' });                   // skip sold-out ones
  await inStock.first().click();

  // TODO 1: click the button named "Add to cart"
  await page.getByRole('button', { name: 'Add to cart' }).click();

  // TODO 2: check that the text "Product added to shopping cart." is visible
await expect(page.getByText('Product added to shopping cart.')).toBeVisible();

  // The number on the cart icon should be 1
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');
});