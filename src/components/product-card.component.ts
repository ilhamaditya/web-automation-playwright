import type { Locator } from '@playwright/test';
import { INVENTORY_LOCATORS } from '@locators/inventory.locators';
import { parsePrice } from '@utils/string.utils';

/**
 * Represents a single inventory item card. Scoped to its own root Locator
 * rather than a global page selector, so `inventoryPage.product('X')` can
 * hand back an isolated component with no risk of matching a different card.
 */
export class ProductCardComponent {
  constructor(private readonly root: Locator) {}

  get name(): Locator {
    return this.root.locator(INVENTORY_LOCATORS.itemName);
  }

  get priceLocator(): Locator {
    return this.root.locator(INVENTORY_LOCATORS.itemPrice);
  }

  private get actionButton(): Locator {
    return this.root.locator(INVENTORY_LOCATORS.itemButton);
  }

  async getPrice(): Promise<number> {
    return parsePrice(await this.priceLocator.innerText());
  }

  async addToCart(): Promise<void> {
    await this.actionButton.click();
  }

  async removeFromCart(): Promise<void> {
    await this.actionButton.click();
  }

  async isInCart(): Promise<boolean> {
    return (await this.actionButton.innerText()).trim().toLowerCase() === 'remove';
  }

  async open(): Promise<void> {
    await this.name.click();
  }
}
