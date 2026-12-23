import { test, expect } from './fixtures';

test('a signed-in customer sees their account', async ({ loggedInPage: page }) => {
  // The menu shows a first and last name (whoever is logged in)
  await expect(page.getByTestId('nav-menu')).toHaveText(/^\s*\S*\p{L}\S*(\s+\S*\p{L}\S*)+\s*$/u);

  // We landed on the account page
  await expect(page.getByTestId('page-title')).toHaveText('My account');

  // The name in the menu matches the name on the customer's profile
  await page.getByTestId('nav-profile').click();
  const firstName = page.getByTestId('first-name');
  const lastName = page.getByTestId('last-name');
  await expect(firstName).not.toHaveValue(''); // wait until the profile has loaded
  await expect(lastName).not.toHaveValue('');
  await expect(page.getByTestId('nav-menu')).toHaveText(
    `${await firstName.inputValue()} ${await lastName.inputValue()}`,
  );
});