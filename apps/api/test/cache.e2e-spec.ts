import type { ConfigService } from '@nestjs/config';
import { CacheService } from '../src/cache/cache.service';
import type { Env } from '../src/config/env';

const REDIS_URL = process.env.REDIS_URL ?? '';

function cacheFor(url: string): CacheService {
  const config = { get: () => url } as unknown as ConfigService<Env, true>;
  return new CacheService(config);
}

async function waitUntilUp(cache: CacheService, ms = 5_000): Promise<void> {
  const deadline = Date.now() + ms;
  while (Date.now() < deadline) {
    if ((await cache.status()) === 'up') return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('Redis did not become ready in time');
}

describe.skipIf(!REDIS_URL)('Redis cache (e2e)', () => {
  const opened: CacheService[] = [];
  const open = (url = REDIS_URL) => {
    const cache = cacheFor(url);
    opened.push(cache);
    return cache;
  };

  afterAll(() => opened.forEach((c) => c.onModuleDestroy()));

  it('reports up when Redis is reachable', async () => {
    const cache = open();
    await waitUntilUp(cache);
    expect(await cache.status()).toBe('up');
  });

  it('stores a value in Redis, not only in memory', async () => {
    const writer = open();
    await waitUntilUp(writer);
    const key = `test:cache:${Date.now()}`;
    await writer.set(key, { name: 'barakah' }, 30);

    // A second instance has an empty memory map, so a hit can only come from Redis.
    const reader = open();
    await waitUntilUp(reader);
    expect(await reader.get(key)).toEqual({ name: 'barakah' });
  });

  it('reports down and never throws when Redis is unreachable', async () => {
    const cache = open('redis://localhost:1');
    expect(await cache.status()).toBe('down');
    await expect(cache.set('k', 1, 5)).resolves.toBeUndefined();
    expect(await cache.get('k')).toBe(1); // memory fallback
  });
});
