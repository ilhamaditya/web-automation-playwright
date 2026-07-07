import path from 'node:path';
import { chromium } from '@playwright/test';
import { env } from '@config/env';
import { getEnvironmentConfig } from '@config/environments';
import { LOGIN_LOCATORS } from '@locators/login.locators';
import { logger } from '@logging/logger';

export const STANDARD_USER_STORAGE_STATE = path.join(__dirname, '.auth/standard-user.json');

/**
 * Runs once for the whole run (unlike hooks/hooks.ts's BeforeAll, which is
 * per-worker). Logs in once via the real UI and persists the session, so any
 * project that opts in via `use: { storageState: STANDARD_USER_STORAGE_STATE }`
 * skips the login form entirely instead of repeating it per scenario.
 */
export default async function globalSetup(): Promise<void> {
  const { uiBaseUrl } = getEnvironmentConfig();
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    await page.goto(uiBaseUrl);
    await page.locator(LOGIN_LOCATORS.usernameInput).fill(env.STANDARD_USER);
    await page.locator(LOGIN_LOCATORS.passwordInput).fill(env.STANDARD_PASSWORD);
    await page.locator(LOGIN_LOCATORS.loginButton).click();
    await page.waitForURL(/inventory\.html/);
    await page.context().storageState({ path: STANDARD_USER_STORAGE_STATE });
    logger.info(`Persisted standard user storage state to ${STANDARD_USER_STORAGE_STATE}`);
  } finally {
    await browser.close();
  }
}
