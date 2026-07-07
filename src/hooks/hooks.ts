import { createBdd } from 'playwright-bdd';
import { test } from '@fixtures/index';
import { logger } from '@logging/logger';

const { Before, After, BeforeAll, AfterAll } = createBdd(test);

/**
 * Runs once per Playwright worker process, not once globally across the
 * whole run - Playwright parallelizes at the worker level, so there is no
 * single-process "before everything" hook here. True run-once setup (e.g.
 * pre-authenticating and saving storageState) lives in global-setup.ts.
 */
BeforeAll(async ({}) => {
  logger.info('Worker starting');
});

AfterAll(async ({}) => {
  logger.info('Worker finished');
});

Before(async ({ $tags, $uri }) => {
  logger.debug(`Scenario starting (${$uri})`, { tags: $tags });
});

/**
 * Scoped to non-API scenarios only: destructuring `page` here would force
 * every scenario - including @api ones with no UI at all - to launch a
 * browser just to satisfy this hook's fixture requirements.
 */
After({ tags: 'not @api' }, async ({ $testInfo, page }) => {
  if ($testInfo.status !== $testInfo.expectedStatus) {
    logger.error(`Scenario failed: ${$testInfo.title}`, {
      status: $testInfo.status,
      errors: $testInfo.errors.map((e) => e.message),
    });
    const screenshot = await page.screenshot({ fullPage: true });
    await $testInfo.attach('failure-screenshot', { body: screenshot, contentType: 'image/png' });
  }
});
