import { Module } from '@nestjs/common';
import { FeaturedService } from './featured.service';
import { FxService } from './fx.service';
import { MarketController } from './market.controller';
import { MetalsService } from './metals.service';
import { PriceProvider } from './price-provider';
import { YahooPriceProvider } from './yahoo-price.provider';

@Module({
  controllers: [MarketController],
  providers: [
    { provide: PriceProvider, useClass: YahooPriceProvider },
    FxService,
    MetalsService,
    FeaturedService,
  ],
  exports: [PriceProvider, FxService, MetalsService],
})
export class MarketModule {}
