import { mergeTests } from '@playwright/test';
import { test as bddBase } from 'playwright-bdd';
import { test as pagesTest } from '@fixtures/pages.fixture';
import { test as apiTest } from '@fixtures/api.fixture';
import { test as loggerTest } from '@fixtures/logger.fixture';
import { test as testDataTest } from '@fixtures/test-data.fixture';

/**
 * Single composition root: every fixture module is independent and could be
 * unit-tested/imported on its own, but step definitions and hooks only ever
 * import `test`/`expect` from here so there is exactly one fixture pool for
 * the whole suite.
 */
export const test = mergeTests(bddBase, pagesTest, apiTest, loggerTest, testDataTest);

export { expect } from '@playwright/test';

export type { PageFixtures } from '@fixtures/pages.fixture';
export type { ApiFixtures } from '@fixtures/api.fixture';
export type { LoggerFixtures } from '@fixtures/logger.fixture';
export type { TestDataFixtures } from '@fixtures/test-data.fixture';
