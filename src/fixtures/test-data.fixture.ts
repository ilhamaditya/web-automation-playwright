import { test as base } from '@playwright/test';
import { CheckoutInfoFactory } from '@factories/checkout-info.factory';
import type { CheckoutInfo } from '@shared/types/user.types';

export type TestDataFixtures = {
  randomCheckoutInfo: CheckoutInfo;
};

/**
 * Test-scoped (default scope), so every scenario gets its own freshly
 * generated data - no cross-test leakage even under full parallelism.
 */
export const test = base.extend<TestDataFixtures>({
  randomCheckoutInfo: async ({}, use) => {
    await use(CheckoutInfoFactory.random());
  },
});
