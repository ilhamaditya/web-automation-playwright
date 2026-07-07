import { faker } from '@faker-js/faker';

/**
 * Thin wrapper over faker so every module gets random data through one seam.
 * Seeding here (rather than per-call) keeps a given test run reproducible
 * when TEST_DATA_SEED is set, without forcing determinism on by default.
 */
const seed = process.env.TEST_DATA_SEED;
if (seed) {
  faker.seed(Number.parseInt(seed, 10));
}

export const random = {
  firstName: () => faker.person.firstName(),
  lastName: () => faker.person.lastName(),
  postalCode: () => faker.location.zipCode(),
  email: () => faker.internet.email(),
  jobTitle: () => faker.person.jobTitle(),
  fullName: () => faker.person.fullName(),
};
