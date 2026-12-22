import { test as base, expect, type Page } from '@playwright/test';

export const test = base.extend<{ guestCheckout: Page }>({
  guestCheckout: async ({ page }, use) => {
    // Setup: add an in-stock product, then open guest checkout
    await page.goto('https://practicesoftwaretesting.com');
    await page
      .getByRole('link')
      .filter({ has: page.getByTestId('product-name') })
      .filter({ hasNotText: 'Out of stock' })
      .first()
      .click();
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.getByTestId('nav-cart').click();
    await page.getByTestId('proceed-1').click();
    await page.getByRole('tab', { name: 'Continue as Guest' }).click();

    await use(page);   // hand the ready page to the test
  },
});

export { expect };