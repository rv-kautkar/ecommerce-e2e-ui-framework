import { test, expect } from '../fixtures/baseTest';
import data from '../test-data/usersAndProducts.json';

test.describe('Authentication Flows (Positive & Negative)', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('@smoke Valid user logs in successfully', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(data.users.standard.username, data.users.standard.password);
    await inventoryPage.assertLoaded();
  });

  test('@negative Locked out user is blocked with error message', async ({ loginPage }) => {
    await loginPage.login(data.users.lockedOut.username, data.users.lockedOut.password);
    await loginPage.assertErrorMessage(data.users.lockedOut.expectedError);
  });

  test('@negative Invalid credentials show authentication error', async ({ loginPage }) => {
    await loginPage.login(data.users.invalid.username, data.users.invalid.password);
    await loginPage.assertErrorMessage(data.users.invalid.expectedError);
  });

  test('@negative Empty username and password trigger required validation', async ({ loginPage }) => {
    await loginPage.login('', '');
    await loginPage.assertErrorMessage('Username is required');
  });

  test('@negative Direct access to inventory page without login redirects to login', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await loginPage.assertErrorMessage("You can only access '/inventory.html' when you are logged in");
  });
});
