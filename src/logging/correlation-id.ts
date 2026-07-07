import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';

const storage = new AsyncLocalStorage<string>();

/**
 * Runs `fn` with a correlation ID bound for its entire async call tree
 * (page actions, API calls, log lines) so every log line for one scenario
 * can be grepped out of a shared CI log stream by a single ID.
 */
export function withCorrelationId<T>(fn: () => T, correlationId: string = randomUUID()): T {
  return storage.run(correlationId, fn);
}

export function getCorrelationId(): string | undefined {
  return storage.getStore();
}
