import type { Locator, Page } from '@playwright/test';
import { HEADER_LOCATORS } from '@locators/header.locators';

/**
 * The app header/burger-menu is present on every authenticated page.
 * Page objects compose this instead of extending a shared base class,
 * so a page only depends on the header if it actually renders one.
 */
export class HeaderComponent {
  constructor(private readonly page: Page) {}

  get title(): Locator {
    return this.page.locator(HEADER_LOCATORS.pageTitle);
  }

  get cartBadge(): Locator {
    return this.page.locator(HEADER_LOCATORS.cartBadge);
  }

  private get cartLink(): Locator {
    return this.page.locator(HEADER_LOCATORS.cartLink);
  }

  private get menuButton(): Locator {
    return this.page.locator(HEADER_LOCATORS.menuButton);
  }

  private get closeMenuButton(): Locator {
    return this.page.locator(HEADER_LOCATORS.closeMenuButton);
  }

  private get logoutLink(): Locator {
    return this.page.locator(HEADER_LOCATORS.logoutLink);
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async getCartItemCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) {
      return 0;
    }
    const text = await this.cartBadge.textContent();
    return text ? Number.parseInt(text, 10) : 0;
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.waitFor({ state: 'visible' });
    await this.logoutLink.click();
  }

  async closeMenu(): Promise<void> {
    await this.closeMenuButton.click();
  }
}
