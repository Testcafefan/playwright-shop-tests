// spec: specs/guest-checkout.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures';

test.describe('Guest checkout form', () => {
  test('Whitespace-only names are rejected', async ({ guestCheckout: page }) => {
    const email = page.getByTestId('guest-email');
    const firstName = page.getByTestId('guest-first-name');
    const lastName = page.getByTestId('guest-last-name');

    // 1. Fill Email address, and both name fields with three spaces
    await email.fill('qa.guest@example.com');
    await firstName.fill('   ');
    await lastName.fill('   ');
    await expect(email).toHaveValue('qa.guest@example.com');
    await expect(firstName).toHaveValue('   ');
    await expect(lastName).toHaveValue('   ');

    

    // 2. Press Enter in the Last name field (submits the guest identity form, not an order)
    await lastName.press('Enter');

    // Known bug: names made only of spaces are accepted. No name errors are shown and the
    // page moves on to "Continuing as guest" with a blank name. They must be rejected.
    test.fail();

    await expect(page.getByTestId('guest-first-name-error')).toHaveText('First name is required');
    await expect(page.getByTestId('guest-last-name-error')).toHaveText('Last name is required');
    await expect(page.getByTestId('guest-submit')).toBeVisible();
   
    // 3. Stop. Do not click 'Proceed to checkout'; no order is submitted
  });
});
