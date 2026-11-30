import type { MiddlewareHandler } from 'hono';
import type { Env } from '../index.js';

export const idempotencyMiddleware: MiddlewareHandler<{ Bindings: Env }> = (c, next) => {
  const idempotencyKey = c.req.header('Idempotency-Key');
  if (!idempotencyKey) return next();

  // TODO: Check if idempotency key already processed
  // For MVP, just pass through
  return next();
};
