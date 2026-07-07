import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/base.page';
import { HeaderComponent } from '@components/header.component';
import { ProductCardComponent } from '@components/product-card.component';
import { INVENTORY_LOCATORS } from '@locators/inventory.locators';
import { ROUTES } from '@constants/routes';

export class InventoryPage extends BasePage {
  protected readonly path = ROUTES.INVENTORY;

  readonly header: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
  }

  get items(): Locator {
    return this.page.locator(INVENTORY_LOCATORS.inventoryItem);
  }

  /** Returns a scoped component for the card matching `productName` exactly. */
  product(productName: string): ProductCardComponent {
    const root = this.items.filter({
      has: this.page.locator(INVENTORY_LOCATORS.itemName, { hasText: productName }),
    });
    return new ProductCardComponent(root);
  }

  async getProductNames(): Promise<string[]> {
    return this.page.locator(INVENTORY_LOCATORS.itemName).allInnerTexts();
  }

  /** `label` is the visible dropdown text, e.g. "Price (low to high)". */
  async sortBy(label: string): Promise<void> {
    await this.page.locator(INVENTORY_LOCATORS.sortDropdown).selectOption({ label });
  }
}
