
import Redis from 'ioredis';
import { env } from './env';
import { logger } from '../utils/logger';

let redis: Redis | null = null;

export function getRedis(): Redis | null {
  return redis;
}

export async function connectRedis(): Promise<void> {
  const client = new Redis(env.REDIS_URL, {
    maxRetriesPerRequest: 1,
    enableReadyCheck: false,
    lazyConnect: true,
    connectTimeout: 3000,

    // Redis unavailable hone par repeated reconnect attempts band
    retryStrategy: () => null,
  });

  // Error listener connect() se pehle attach karo
  client.on('error', (err) => {
    logger.warn('Redis error:', err.message);
  });

  try {
    await client.connect();

    redis = client;
    logger.info('✅ Redis connected');
  } catch (error) {
    redis = null;

    logger.warn(
      '⚠️ Redis unavailable — caching and queues disabled'
    );

    client.disconnect();
  }
}
