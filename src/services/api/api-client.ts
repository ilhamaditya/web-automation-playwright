import type { APIRequestContext, APIResponse } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { logger } from '@logging/logger';
import { TIMEOUTS } from '@constants/timeouts';

/**
 * Thin wrapper around Playwright's APIRequestContext. Every request gets a
 * correlation ID header and a structured log line, so a failing API step can
 * be traced through CI logs without re-running with --debug.
 */
export class ApiClient {
  private readonly log = logger.child('ApiClient');

  constructor(private readonly request: APIRequestContext) {}

  async get(path: string, headers: Record<string, string> = {}): Promise<APIResponse> {
    return this.send('GET', path, undefined, headers);
  }

  async post(
    path: string,
    body: unknown,
    headers: Record<string, string> = {},
  ): Promise<APIResponse> {
    return this.send('POST', path, body, headers);
  }

  private async send(
    method: 'GET' | 'POST',
    path: string,
    body: unknown,
    headers: Record<string, string>,
  ): Promise<APIResponse> {
    const correlationId = randomUUID();
    const requestHeaders = { 'x-correlation-id': correlationId, ...headers };

    this.log.info(`${method} ${path}`, { correlationId, body });

    const response = await this.request.fetch(path, {
      method,
      headers: requestHeaders,
      data: body,
      timeout: TIMEOUTS.API_REQUEST,
    });

    this.log.info(`${method} ${path} -> ${response.status()}`, { correlationId });
    return response;
  }

  /**
   * Fail-fast guard for services that are about to parse a body: an
   * unexpected status surfaces as "expected 200, got 401 + body" instead of
   * a JSON parse error three lines later.
   */
  async expectStatus(response: APIResponse, expected: number): Promise<void> {
    if (response.status() !== expected) {
      const body = (await response.text()).slice(0, 500);
      throw new Error(
        `Expected status ${expected} but got ${response.status()} for ${response.url()}\nResponse body: ${body}`,
      );
    }
  }
}
