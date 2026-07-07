import type { Locator, Page } from '@playwright/test';
import { ERROR_BANNER_LOCATORS } from '@locators/error-banner.locators';

/**
 * SauceDemo renders the same [data-test="error"] banner on the login page
 * and every checkout step. One component covers all of them instead of each
 * page object redeclaring an identical locator.
 */
export class ErrorBannerComponent {
  constructor(private readonly page: Page) {}

  get message(): Locator {
    return this.page.locator(ERROR_BANNER_LOCATORS.message);
  }
}
