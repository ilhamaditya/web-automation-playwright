/**
 * Polls `predicate` until it returns true or the timeout elapses. Reserve this
 * for the rare case with no Playwright web-first assertion equivalent —
 * prefer `expect.poll`/auto-retrying locator assertions everywhere else.
 */
export async function waitUntil(
  predicate: () => Promise<boolean> | boolean,
  options: { timeoutMs?: number; intervalMs?: number; message?: string } = {},
): Promise<void> {
  const { timeoutMs = 10_000, intervalMs = 250, message = 'Condition not met in time' } = options;
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (await predicate()) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }
  throw new Error(message);
}
