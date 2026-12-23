// spec: specs/guest-checkout.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures';

test.describe('Guest checkout form', () => {
  test('Valid details show the guest confirmation', async ({ guestCheckout: page }) => {
    const email = page.getByTestId('guest-email');
    const firstName = page.getByTestId('guest-first-name');
    const lastName = page.getByTestId('guest-last-name');

    // 1. Fill Email address, First name and Last name
    await email.fill('qa.guest@example.com');
    await firstName.fill('Test');
    await lastName.fill('Guest');
    await expect(email).toHaveValue('qa.guest@example.com');
    await expect(firstName).toHaveValue('Test');
    await expect(lastName).toHaveValue('Guest');

    // 2. Click 'Continue as Guest'
    await page.getByTestId('guest-submit').click();
    await expect(page.getByText('Continuing as guest:')).toHaveText(
      'Continuing as guest: Test Guest (qa.guest@example.com)',
    );
    await expect(page.getByTestId('proceed-2-guest')).toBeVisible();
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByRole('listitem').filter({ hasText: 'Sign in' })).toHaveClass(/\bcurrent\b/);

    // 3. Stop. Do not click 'Proceed to checkout'; no order is submitted
  });
});
