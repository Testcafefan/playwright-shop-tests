import { test as base, expect, type Page } from '@playwright/test';

type Fixtures = {
  guestCheckout: Page;
  loggedInPage: Page;
};

export const test = base.extend<Fixtures>({
  // Adds a product and opens guest checkout
  guestCheckout: async ({ page }, use) => {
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
    await use(page);
  },

  // Signs in with the shop's public demo account
  loggedInPage: async ({ page }, use) => {
    await page.goto('https://practicesoftwaretesting.com/auth/login');
   // await page.getByTestId('email').fill('customer@practicesoftwaretesting.com');
   await page.getByTestId('email').fill('customer2@practicesoftwaretesting.com');
    await page.getByTestId('password').fill('welcome01');
    await page.getByTestId('login-submit').click();
    await expect(page.getByTestId('nav-menu')).toBeVisible(); // wait until signed in
    await use(page);
  },
});

export { expect };