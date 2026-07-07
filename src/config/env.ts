import 'dotenv/config';
import { z } from 'zod';

const EnvSchema = z.object({
  TEST_ENV: z.enum(['dev', 'staging', 'prod']).default('dev'),
  UI_BASE_URL: z.string().url().default('https://www.saucedemo.com'),
  API_BASE_URL: z.string().url().default('https://jsonplaceholder.typicode.com'),
  /** Optional: sent as x-api-key on every API-project request when non-empty. */
  API_KEY: z.string().default(''),

  STANDARD_USER: z.string().default('standard_user'),
  STANDARD_PASSWORD: z.string().default('secret_sauce'),
  LOCKED_OUT_USER: z.string().default('locked_out_user'),

  HEADLESS: z
    .string()
    .default('true')
    .transform((value) => value === 'true'),
  WORKERS: z.coerce.number().int().positive().default(4),
  RETRIES: z.coerce.number().int().nonnegative().default(1),
  TRACE: z.enum(['on', 'off', 'on-first-retry', 'retain-on-failure']).default('on-first-retry'),
  VIDEO: z.enum(['on', 'off', 'retain-on-failure', 'on-first-retry']).default('retain-on-failure'),

  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),

  ALLURE_RESULTS_DIR: z.string().default('reports/allure-results'),
});

export type Env = z.infer<typeof EnvSchema>;

/**
 * Fails fast on boot if the process environment doesn't match the contract,
 * rather than surfacing confusing errors deep inside a test run.
 */
function loadEnv(): Env {
  const parsed = EnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues.map(
      (issue) => `- ${issue.path.join('.')}: ${issue.message}`,
    );
    throw new Error(`Invalid environment configuration:\n${issues.join('\n')}`);
  }
  return parsed.data;
}

export const env = loadEnv();
