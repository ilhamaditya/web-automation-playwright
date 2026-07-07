import { createBdd } from 'playwright-bdd';
import { test, expect } from '@fixtures/index';
import { UserFactory } from '@factories/user.factory';
import type { Credentials } from '@shared/types/user.types';

const { Given, When, Then } = createBdd(test);

function resolveUser(userType: string): Credentials {
  switch (userType) {
    case 'standard':
      return UserFactory.standard();
    case 'locked-out':
      return UserFactory.lockedOut();
    case 'invalid':
      return UserFactory.withInvalidPassword();
    case 'problem':
      return UserFactory.problem();
    case 'performance-glitch':
      return UserFactory.performanceGlitch();
    default:
      throw new Error(`Unknown user type "${userType}"`);
  }
}

Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.goto();
});

When('I log in as the {string} user', async ({ loginPage }, userType: string) => {
  await loginPage.login(resolveUser(userType));
});

Given('I am logged in as the {string} user', async ({ loginPage }, userType: string) => {
  await loginPage.goto();
  await loginPage.login(resolveUser(userType));
});

Then('I should be redirected to the inventory page', async ({ page, inventoryPage }) => {
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(inventoryPage.header.title).toHaveText('Products');
});

Then('I should see the error message {string}', async ({ errorBanner }, message: string) => {
  await expect(errorBanner.message).toContainText(message);
});
