import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/base.page';
import {
  CHECKOUT_COMPLETE_LOCATORS,
  CHECKOUT_STEP_ONE_LOCATORS,
  CHECKOUT_STEP_TWO_LOCATORS,
} from '@locators/checkout.locators';
import { ROUTES } from '@constants/routes';
import { parsePrice } from '@utils/string.utils';
import type { CheckoutInfo } from '@shared/types/user.types';

/**
 * Models all three checkout steps in one page object because SauceDemo treats
 * them as a single linear wizard sharing one URL family; splitting them into
 * three classes would only add indirection without isolating any real change.
 */
export class CheckoutPage extends BasePage {
  protected readonly path = ROUTES.CHECKOUT_STEP_ONE;

  constructor(page: Page) {
    super(page);
  }

  private get firstNameInput(): Locator {
    return this.page.locator(CHECKOUT_STEP_ONE_LOCATORS.firstNameInput);
  }

  private get lastNameInput(): Locator {
    return this.page.locator(CHECKOUT_STEP_ONE_LOCATORS.lastNameInput);
  }

  private get postalCodeInput(): Locator {
    return this.page.locator(CHECKOUT_STEP_ONE_LOCATORS.postalCodeInput);
  }

  private get continueButton(): Locator {
    return this.page.locator(CHECKOUT_STEP_ONE_LOCATORS.continueButton);
  }

  private get finishButton(): Locator {
    return this.page.locator(CHECKOUT_STEP_TWO_LOCATORS.finishButton);
  }

  get totalLabel(): Locator {
    return this.page.locator(CHECKOUT_STEP_TWO_LOCATORS.totalLabel);
  }

  get completeHeader(): Locator {
    return this.page.locator(CHECKOUT_COMPLETE_LOCATORS.completeHeader);
  }

  private get backHomeButton(): Locator {
    return this.page.locator(CHECKOUT_COMPLETE_LOCATORS.backHomeButton);
  }

  async fillCheckoutInfo(info: CheckoutInfo): Promise<void> {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async getTotal(): Promise<number> {
    return parsePrice(await this.totalLabel.innerText());
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async backToProducts(): Promise<void> {
    await this.backHomeButton.click();
  }
}
