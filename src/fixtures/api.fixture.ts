import { test as base } from '@playwright/test';
import { ApiClient } from '@services/api/api-client';
import { UsersApiService } from '@services/api/users-api.service';
import type { ApiUser, CreateUserResponse } from '@shared/types/api.types';

/** Per-scenario scratch space for passing API responses from a When step to a Then step. */
export type ApiScenarioContext = {
  apiUser?: ApiUser;
  createdUser?: CreateUserResponse;
};

export type ApiFixtures = {
  apiClient: ApiClient;
  usersApiService: UsersApiService;
  apiContext: ApiScenarioContext;
};

/**
 * `request` is Playwright's built-in APIRequestContext fixture - reused here
 * instead of creating a second HTTP client, so API steps share the same
 * connection pooling/tracing Playwright already gives UI steps. Its baseURL
 * comes from the "api" project config (see playwright.config.ts), not from
 * here, so this module stays UI/project agnostic.
 */
export const test = base.extend<ApiFixtures>({
  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
  usersApiService: async ({ apiClient }, use) => {
    await use(new UsersApiService(apiClient));
  },
  apiContext: async ({}, use) => {
    await use({});
  },
});
