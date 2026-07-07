import winston from 'winston';
import { env } from '@config/env';
import { getCorrelationId } from '@logging/correlation-id';

const isCi = process.env.CI === 'true' || process.env.CI === '1';

const correlationFormat = winston.format((info) => {
  const correlationId = getCorrelationId();
  if (correlationId) {
    info.correlationId = correlationId;
  }
  return info;
});

const baseLogger = winston.createLogger({
  level: env.LOG_LEVEL,
  format: winston.format.combine(
    correlationFormat(),
    winston.format.timestamp(),
    isCi
      ? winston.format.json()
      : winston.format.combine(
          winston.format.colorize(),
          winston.format.printf(({ timestamp, level, message, correlationId, ...meta }) => {
            const cid = correlationId ? ` [${String(correlationId).slice(0, 8)}]` : '';
            const rest = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
            return `${timestamp} ${level}${cid}: ${message}${rest}`;
          }),
        ),
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'reports/logs/test-run.log' }),
  ],
});

export interface Logger {
  debug(message: string, meta?: Record<string, unknown>): void;
  info(message: string, meta?: Record<string, unknown>): void;
  warn(message: string, meta?: Record<string, unknown>): void;
  error(message: string, meta?: Record<string, unknown>): void;
  child(scope: string): Logger;
}

function createLogger(scope?: string): Logger {
  const prefix = scope ? `[${scope}] ` : '';
  return {
    debug: (message, meta) => baseLogger.debug(`${prefix}${message}`, meta),
    info: (message, meta) => baseLogger.info(`${prefix}${message}`, meta),
    warn: (message, meta) => baseLogger.warn(`${prefix}${message}`, meta),
    error: (message, meta) => baseLogger.error(`${prefix}${message}`, meta),
    child: (childScope: string) => createLogger(scope ? `${scope}:${childScope}` : childScope),
  };
}

export const logger = createLogger();
