import { createBdd } from 'playwright-bdd';
import { test, expect } from '@fixtures/index';

const { When, Then } = createBdd(test);

When('I request the user with id {int}', async ({ usersApiService, apiContext }, id: number) => {
  apiContext.apiUser = await usersApiService.getUser(id);
});

Then(
  'the response should contain a user with email {string}',
  async ({ apiContext }, email: string) => {
    expect(apiContext.apiUser?.email).toBe(email);
  },
);

When(
  'I create a user named {string} with the job {string}',
  async ({ usersApiService, apiContext }, name: string, job: string) => {
    apiContext.createdUser = await usersApiService.createUser({ name, job });
  },
);

Then(
  'the created user should have the name {string} and job {string}',
  async ({ apiContext }, name: string, job: string) => {
    expect(apiContext.createdUser?.name).toBe(name);
    expect(apiContext.createdUser?.job).toBe(job);
  },
);
