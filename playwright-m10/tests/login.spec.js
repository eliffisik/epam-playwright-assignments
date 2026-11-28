import { test, expect } from '../support/fixtures.js';
import { USERNAME, PASSWORD } from '../support/auth-state.js';

test.use({ signedIn: false });

test('a standard user can sign in', async ({ loginPage, inventoryPage, page }) => {
  await loginPage.signIn(USERNAME, PASSWORD, { typeUsername: true });

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.title).toBeVisible();
});

test('an incorrect password is rejected', async ({ loginPage }) => {
  await loginPage.signIn(USERNAME, 'incorrect-password');

  await expect(loginPage.error).toContainText('Username and password do not match');
});

test('a locked-out user cannot sign in', async ({ loginPage }) => {
  await loginPage.signIn('locked_out_user', PASSWORD);

  await expect(loginPage.error).toContainText('Sorry, this user has been locked out');
});
