import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import type { FeaturedQuotesDto } from '@barakahfi/shared';
import { CacheService, LAST_KNOWN_TTL_SECONDS } from '../cache/cache.service';
import { PriceProvider } from './price-provider';

/** Real tickers shown on the public home page. Prices only, no compliance claim. */
export const FEATURED = [
  { symbol: 'AAPL', name: 'Apple' },
  { symbol: 'MSFT', name: 'Microsoft' },
  { symbol: 'NVDA', name: 'NVIDIA' },
  { symbol: 'GOOGL', name: 'Alphabet' },
] as const;

const KEY = 'market:featured';
export const FEATURED_TTL_MS = 60_000; // how long the quotes count as fresh

interface Stored {
  quotes: FeaturedQuotesDto['quotes'];
  at: number;
}

@Injectable()
export class FeaturedService {
  constructor(
    private readonly prices: PriceProvider,
    private readonly cache: CacheService,
  ) {}

  async get(): Promise<FeaturedQuotesDto> {
    const hit = await this.cache.get<Stored>(KEY);
    if (hit && Date.now() - hit.at < FEATURED_TTL_MS) return this.shape(hit, 'live');

    const live = await this.prices.quote(FEATURED.map((f) => f.symbol));
    const quotes = FEATURED.flatMap((f) => {
      const q = live.get(f.symbol);
      if (!q) return [];
      const change =
        q.previousClose && !q.previousClose.isZero()
          ? q.price.sub(q.previousClose).div(q.previousClose).mul(100).toNumber()
          : null;
      return [
        {
          symbol: f.symbol,
          name: f.name,
          price: q.price.toFixed(2),
          currency: q.currency,
          changePercent: change === null ? null : Math.round(change * 100) / 100,
        },
      ];
    });

    if (quotes.length > 0) {
      const stored: Stored = { quotes, at: Date.now() };
      await this.cache.set(KEY, stored, LAST_KNOWN_TTL_SECONDS);
      return this.shape(stored, 'live');
    }
    if (hit) return this.shape(hit, 'cached'); // stale beats nothing
    throw new ServiceUnavailableException('Market prices are unavailable right now');
  }

  private shape(s: Stored, source: FeaturedQuotesDto['source']): FeaturedQuotesDto {
    return { quotes: s.quotes, source, asOf: new Date(s.at).toISOString() };
  }
}
