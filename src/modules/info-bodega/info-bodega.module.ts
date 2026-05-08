import { Module } from '@nestjs/common';
import { InfoBodegaService } from './info-bodega.service';
import { InfoBodegaController } from './info-bodega.controller';

@Module({
  controllers: [InfoBodegaController],
  providers: [InfoBodegaService],
})
export class InfoBodegaModule {}
