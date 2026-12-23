// spec: specs/guest-checkout.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures';

test.describe('Guest checkout form', () => {
  test('Empty submission shows all required-field errors', async ({ guestCheckout: page }) => {
    const email = page.getByTestId('guest-email');
    const firstName = page.getByTestId('guest-first-name');
    const lastName = page.getByTestId('guest-last-name');
    const emailError = page.getByTestId('guest-email-error');
    const firstNameError = page.getByTestId('guest-first-name-error');
    const lastNameError = page.getByTestId('guest-last-name-error');

    // 1. Focus Email address, First name and Last name in turn and tab out without typing
    for (const field of [email, firstName, lastName]) {
      await expect(field).toHaveValue('');
      await field.focus();
      await field.press('Tab');
      await expect(field).not.toBeFocused();
    }
    await expect(emailError).toBeHidden();
    await expect(firstNameError).toBeHidden();
    await expect(lastNameError).toBeHidden();

    // 2. Click 'Continue as Guest'
    await page.getByTestId('guest-submit').click();
    await expect(emailError).toHaveText('Email is required');
    await expect(firstNameError).toHaveText('First name is required');
    await expect(lastNameError).toHaveText('Last name is required');
    for (const field of [email, firstName, lastName]) {
      await expect(field).toHaveAttribute('aria-invalid', 'true');
    }
    await expect(page.getByTestId('guest-submit')).toBeVisible();

    // 3. Stop. Do not continue to later checkout steps; no order is submitted
    await expect(page.getByTestId('proceed-2-guest')).toBeHidden();
    await expect(page).toHaveURL(/\/checkout$/);
  });
});
