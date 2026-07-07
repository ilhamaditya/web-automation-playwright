import { createBdd } from 'playwright-bdd';
import { test, expect } from '@fixtures/index';

const { Given, When, Then } = createBdd(test);

When('I add {string} to the cart', async ({ inventoryPage }, productName: string) => {
  await inventoryPage.product(productName).addToCart();
});

Given('I have added {string} to the cart', async ({ inventoryPage }, productName: string) => {
  await inventoryPage.product(productName).addToCart();
});

When('I remove {string} from the cart', async ({ inventoryPage }, productName: string) => {
  await inventoryPage.product(productName).removeFromCart();
});

Then('the cart badge should show {string} item', async ({ inventoryPage }, count: string) => {
  await expect(inventoryPage.header.cartBadge).toHaveText(count);
});

Then('the cart badge should not be visible', async ({ inventoryPage }) => {
  await expect(inventoryPage.header.cartBadge).toBeHidden();
});

When('I sort products by {string}', async ({ inventoryPage }, label: string) => {
  await inventoryPage.sortBy(label);
});

Then(
  'the first product listed should be {string}',
  async ({ inventoryPage }, productName: string) => {
    const names = await inventoryPage.getProductNames();
    expect(names[0]).toBe(productName);
  },
);
