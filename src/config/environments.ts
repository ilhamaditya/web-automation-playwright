import { env, type Env } from '@config/env';

export interface EnvironmentConfig {
  name: string;
  uiBaseUrl: string;
  apiBaseUrl: string;
}

type TestEnvName = Env['TEST_ENV'];

/**
 * Per-environment overrides. UI_BASE_URL/API_BASE_URL env vars always win when set;
 * this map is what CI/local defaults fall back to per TEST_ENV so the same
 * feature files run unmodified against dev/staging/prod.
 */
const ENVIRONMENTS: Record<TestEnvName, EnvironmentConfig> = {
  dev: {
    name: 'dev',
    uiBaseUrl: 'https://www.saucedemo.com',
    apiBaseUrl: 'https://jsonplaceholder.typicode.com',
  },
  staging: {
    name: 'staging',
    uiBaseUrl: 'https://www.saucedemo.com',
    apiBaseUrl: 'https://jsonplaceholder.typicode.com',
  },
  prod: {
    name: 'prod',
    uiBaseUrl: 'https://www.saucedemo.com',
    apiBaseUrl: 'https://jsonplaceholder.typicode.com',
  },
};

export function getEnvironmentConfig(): EnvironmentConfig {
  const base = ENVIRONMENTS[env.TEST_ENV];
  return {
    ...base,
    uiBaseUrl: env.UI_BASE_URL || base.uiBaseUrl,
    apiBaseUrl: env.API_BASE_URL || base.apiBaseUrl,
  };
}
