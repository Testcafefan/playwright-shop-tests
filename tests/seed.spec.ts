import { test, expect } from './fixtures';

test('seed', async ({ guestCheckout: page }) => {
  // The fixture has already opened guest checkout
  await expect(page.getByTestId('guest-email')).toBeVisible();
});
