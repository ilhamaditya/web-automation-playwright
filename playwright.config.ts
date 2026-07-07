import path from 'node:path';
import { defineConfig, devices, type ReporterDescription } from '@playwright/test';
import { defineBddConfig, cucumberReporter } from 'playwright-bdd';
import { env } from '@config/env';
import { getEnvironmentConfig } from '@config/environments';
import { TIMEOUTS } from '@constants/timeouts';

const bddTestDir = defineBddConfig({
  features: 'features/**/*.feature',
  // Step files import `test` from our fixture composition root
  // (src/fixtures/index.ts), so every scenario gets our page objects,
  // API client, and logging fixtures automatically. Including
  // src/fixtures/**/*.ts in this glob lets playwright-bdd auto-detect that
  // as the `test` export to use in generated spec files.
  steps: ['src/steps/**/*.ts', 'src/hooks/**/*.ts', 'src/fixtures/**/*.ts'],
});

const { uiBaseUrl, apiBaseUrl } = getEnvironmentConfig();

const isCi = !!process.env.CI;

export default defineConfig({
  testDir: bddTestDir,
  globalSetup: path.join(__dirname, 'global-setup.ts'),

  timeout: TIMEOUTS.TEST,
  expect: { timeout: TIMEOUTS.ASSERTION },

  fullyParallel: true,
  forbidOnly: isCi,
  retries: env.RETRIES,
  workers: isCi ? env.WORKERS : undefined,

  reporter: [
    ['list'],
    // CI shards emit blob reports that the merge job stitches into a single
    // HTML/JUnit report; locally the interactive HTML report is more useful.
    ...(isCi
      ? ([['blob', { outputDir: 'reports/blob-report' }]] satisfies ReporterDescription[])
      : ([
          ['html', { outputFolder: 'reports/html-report', open: 'never' }],
        ] satisfies ReporterDescription[])),
    ['junit', { outputFile: 'reports/junit/results.xml' }],
    ['allure-playwright', { resultsDir: env.ALLURE_RESULTS_DIR }],
    cucumberReporter('html', { outputFile: 'reports/cucumber-report.html' }),
  ],

  use: {
    baseURL: uiBaseUrl,
    headless: env.HEADLESS,
    actionTimeout: TIMEOUTS.ACTION,
    navigationTimeout: TIMEOUTS.NAVIGATION,
    trace: env.TRACE,
    video: env.VIDEO,
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: '**/api/**',
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      testIgnore: '**/api/**',
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      testIgnore: '**/api/**',
    },
    {
      name: 'api',
      use: {
        baseURL: apiBaseUrl,
        // Real API targets usually require a key; harmless no-op when unset.
        ...(env.API_KEY ? { extraHTTPHeaders: { 'x-api-key': env.API_KEY } } : {}),
      },
      testMatch: '**/api/**',
    },
  ],
});
