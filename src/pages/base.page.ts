import type { Page } from '@playwright/test';
import { getEnvironmentConfig } from '@config/environments';
import { logger } from '@logging/logger';

/**
 * Shared navigation/readiness primitives only. Deliberately has no assert*
 * methods — assertions belong in step definitions so a failed expectation
 * always points at the Gherkin step that made it, not a buried page method.
 */
export abstract class BasePage {
  protected readonly log = logger.child(this.constructor.name);

  constructor(protected readonly page: Page) {}

  protected abstract readonly path: string;

  async goto(): Promise<void> {
    const { uiBaseUrl } = getEnvironmentConfig();
    this.log.info(`Navigating to ${this.path}`);
    await this.page.goto(`${uiBaseUrl}${this.path}`);
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }
}
