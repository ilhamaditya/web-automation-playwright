import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/base.page';
import { HeaderComponent } from '@components/header.component';
import { CART_LOCATORS } from '@locators/cart.locators';
import { ROUTES } from '@constants/routes';

export class CartPage extends BasePage {
  protected readonly path = ROUTES.CART;

  readonly header: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
  }

  get cartItems(): Locator {
    return this.page.locator(CART_LOCATORS.cartItem);
  }

  private get checkoutButton(): Locator {
    return this.page.locator(CART_LOCATORS.checkoutButton);
  }

  private get continueShoppingButton(): Locator {
    return this.page.locator(CART_LOCATORS.continueShoppingButton);
  }

  async getItemNames(): Promise<string[]> {
    return this.page.locator(CART_LOCATORS.itemName).allInnerTexts();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
