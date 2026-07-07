import { createBdd } from 'playwright-bdd';
import { test, expect } from '@fixtures/index';

const { Given, When, Then } = createBdd(test);

Given('I go to the cart page', async ({ inventoryPage }) => {
  await inventoryPage.header.goToCart();
});

When('I proceed to checkout', async ({ cartPage }) => {
  await cartPage.checkout();
});

When('I fill in my checkout information', async ({ checkoutPage, randomCheckoutInfo }) => {
  await checkoutPage.fillCheckoutInfo(randomCheckoutInfo);
});

When('I continue to the order overview', async ({ checkoutPage }) => {
  await checkoutPage.continueToOverview();
});

When(
  'I continue to the order overview without filling in my information',
  async ({ checkoutPage }) => {
    await checkoutPage.continueToOverview();
  },
);

Then(
  'I should see an order total greater than {string}',
  async ({ checkoutPage }, minimum: string) => {
    const total = await checkoutPage.getTotal();
    expect(total).toBeGreaterThan(Number.parseFloat(minimum));
  },
);

When('I finish the order', async ({ checkoutPage }) => {
  await checkoutPage.finish();
});

Then('I should see the order confirmation {string}', async ({ checkoutPage }, message: string) => {
  await expect(checkoutPage.completeHeader).toHaveText(message);
});
