import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/base.page';
import { LOGIN_LOCATORS } from '@locators/login.locators';
import { ROUTES } from '@constants/routes';
import type { Credentials } from '@shared/types/user.types';

export class LoginPage extends BasePage {
  protected readonly path = ROUTES.LOGIN;

  constructor(page: Page) {
    super(page);
  }

  private get usernameInput(): Locator {
    return this.page.locator(LOGIN_LOCATORS.usernameInput);
  }

  private get passwordInput(): Locator {
    return this.page.locator(LOGIN_LOCATORS.passwordInput);
  }

  private get loginButton(): Locator {
    return this.page.locator(LOGIN_LOCATORS.loginButton);
  }

  async login({ username, password }: Credentials): Promise<void> {
    this.log.info(`Logging in as "${username}"`);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
