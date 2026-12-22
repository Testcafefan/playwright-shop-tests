import { test, expect } from './fixtures';

test('guest checkout rejects an invalid email', async ({ guestCheckout: page }) => {
  await page.getByTestId('guest-email').fill('not-an-email');
  await page.getByTestId('guest-first-name').fill('John');
  await page.getByTestId('guest-last-name').fill('Doe');
  await page.getByTestId('guest-submit').click();
  await expect(page.getByTestId('guest-email-error')).toHaveText('Email format is invalid');
});

test('guest checkout uest checkout requires an email', async ({ guestCheckout: page }) => {
  
  await page.getByTestId('guest-first-name').fill('John');
    await page.getByTestId('guest-last-name').fill('Doe');

  await page.getByTestId('guest-submit').click();
await expect(page.getByTestId('guest-email-error')).toHaveText('Email is required');
});