import { Hono } from 'hono';
import { env } from '../env.js';

export const healthRoutes = new Hono();

healthRoutes.get('/', (c) =>
  c.json({
    status: 'healthy',
    env: env.NODE_ENV,
    timestamp: new Date().toISOString(),
  }),
);
