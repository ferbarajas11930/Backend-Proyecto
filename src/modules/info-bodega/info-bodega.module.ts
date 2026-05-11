import { Module } from '@nestjs/common';
import { InfoBodegaService } from './info-bodega.service';
import { InfoBodegaController } from './info-bodega.controller';
import { PrismaExceptionHandlerService } from 'src/common';

@Module({
  controllers: [InfoBodegaController],
  providers: [InfoBodegaService, PrismaExceptionHandlerService],
})
export class InfoBodegaModule {}
