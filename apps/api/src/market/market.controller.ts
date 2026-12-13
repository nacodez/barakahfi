import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { FeaturedQuotesDto } from '@barakahfi/shared';
import { Public } from '../auth/decorators/public.decorator';
import { FeaturedService } from './featured.service';

/** Public on purpose (home page, no login). Cached for a minute, so it never hammers the feed. */
@ApiTags('market')
@Public()
@Throttle({ default: { limit: 30, ttl: 60_000 } })
@Controller('market')
export class MarketController {
  constructor(private readonly featured: FeaturedService) {}

  @Get('featured')
  get(): Promise<FeaturedQuotesDto> {
    return this.featured.get();
  }
}
