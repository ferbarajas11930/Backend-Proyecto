import { Module } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { ProductoController } from './producto.controller';
import { PrismaExceptionHandlerService } from 'src/common';

@Module({
  controllers: [ProductoController],
  providers: [ProductoService, PrismaExceptionHandlerService],
})
export class ProductoModule {}
