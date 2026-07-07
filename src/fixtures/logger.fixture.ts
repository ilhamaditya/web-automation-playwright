import { randomUUID } from 'node:crypto';
import { test as base } from '@playwright/test';
import { withCorrelationId } from '@logging/correlation-id';
import { logger } from '@logging/logger';

export type LoggerFixtures = {
  correlationId: string;
};

/**
 * Auto fixture (runs for every test with no explicit reference needed).
 * Binds one correlation ID to the whole scenario's async call tree and logs
 * start/finish with the final status, so CI logs read as one line per
 * scenario boundary instead of an undifferentiated stream.
 */
export const test = base.extend<LoggerFixtures>({
  correlationId: [
    async ({}, use, testInfo) => {
      const id = randomUUID();
      await withCorrelationId(async () => {
        logger.info(`Scenario started: ${testInfo.title}`);
        await use(id);
        logger.info(`Scenario finished: ${testInfo.title} [${testInfo.status}]`);
      }, id);
    },
    { auto: true },
  ],
});
