import { Module } from '@nestjs/common';
import { InventarioService } from './inventario.service';
import { InventarioController } from './inventario.controller';
import { PrismaExceptionHandlerService } from 'src/common';

@Module({
  controllers: [InventarioController],
  providers: [InventarioService, PrismaExceptionHandlerService],
})
export class InventarioModule {}
