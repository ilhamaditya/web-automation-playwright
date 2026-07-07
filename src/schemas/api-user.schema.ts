import { z } from 'zod';

/**
 * Contract for JSONPlaceholder's /users resources. Only the fields the tests
 * depend on are declared — zod strips the rest, so upstream additions don't
 * break the suite while removals/renames of depended-on fields fail loudly.
 */
export const GetUserResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  email: z.email(),
});

/** POST /users echoes the request body back with a server-assigned id. */
export const CreateUserResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  job: z.string(),
});
