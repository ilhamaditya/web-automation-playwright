import type { z } from 'zod';

export class SchemaValidationError extends Error {
  constructor(
    context: string,
    public readonly issues: z.ZodIssue[],
  ) {
    const details = issues.map((issue) => `- ${issue.path.join('.')}: ${issue.message}`).join('\n');
    super(`Schema validation failed for ${context}:\n${details}`);
    this.name = 'SchemaValidationError';
  }
}

/**
 * Parses `payload` against `schema`, throwing a SchemaValidationError with a
 * readable diff instead of letting zod's raw ZodError surface in test output.
 */
export function validateAgainstSchema<T>(
  schema: z.ZodType<T>,
  payload: unknown,
  context: string,
): T {
  const result = schema.safeParse(payload);
  if (!result.success) {
    throw new SchemaValidationError(context, result.error.issues);
  }
  return result.data;
}
