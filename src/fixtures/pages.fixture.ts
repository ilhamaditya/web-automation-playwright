import { test as base } from '@playwright/test';
import { LoginPage } from '@pages/login.page';
import { InventoryPage } from '@pages/inventory.page';
import { CartPage } from '@pages/cart.page';
import { CheckoutPage } from '@pages/checkout.page';
import { ErrorBannerComponent } from '@components/error-banner.component';

export type PageFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  /** The [data-test="error"] banner shown on the login page and every checkout step. */
  errorBanner: ErrorBannerComponent;
};

/**
 * One fixture per page object, each lazily instantiated on first use.
 * A scenario that never references `checkoutPage` never builds it - fixture
 * laziness keeps API-only or single-page scenarios cheap.
 */
export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  errorBanner: async ({ page }, use) => {
    await use(new ErrorBannerComponent(page));
  },
});
