import request from 'supertest';
import { createContext, type TestContext } from './support';

describe('market featured quotes (e2e)', () => {
  let ctx: TestContext;

  beforeAll(async () => {
    ctx = await createContext();
  });
  afterAll(() => ctx.close());

  it('is public, returns live quotes with the day change, and caches them', async () => {
    ctx.prices.set('AAPL', 110, 100);
    ctx.prices.set('MSFT', 200, 250);
    const before = ctx.prices.calls;

    const res = await request(ctx.server).get('/api/v1/market/featured').expect(200); // no cookies
    const body = res.body as {
      data: {
        source: string;
        quotes: Array<{ symbol: string; price: string; changePercent: number | null }>;
      };
    };
    expect(body.data.source).toBe('live');
    const aapl = body.data.quotes.find((q) => q.symbol === 'AAPL');
    expect(aapl).toMatchObject({ price: '110.00', changePercent: 10 });
    expect(body.data.quotes.find((q) => q.symbol === 'MSFT')?.changePercent).toBe(-20);
    expect(body.data.quotes.some((q) => q.symbol === 'NVDA')).toBe(false); // feed had no quote

    await request(ctx.server).get('/api/v1/market/featured').expect(200);
    expect(ctx.prices.calls - before).toBe(1); // second call came from the cache
  });
});
