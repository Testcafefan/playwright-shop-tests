import { test, expect } from './fixtures';

test('a signed-in customer sees their account', async ({ loggedInPage: page }) => {
  // The menu shows the customer's name
  await expect(page.getByTestId('nav-menu')).toContainText('Jane Doe');

  // We landed on the account page
  await expect(page.getByTestId('page-title')).toHaveText('My account');
});