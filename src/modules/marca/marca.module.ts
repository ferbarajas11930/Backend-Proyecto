import { Module } from '@nestjs/common';
import { MarcaService } from './marca.service';
import { MarcaController } from './marca.controller';
import { PrismaExceptionHandlerService } from 'src/common';

@Module({
  controllers: [MarcaController],
  providers: [MarcaService, PrismaExceptionHandlerService],
})
export class MarcaModule { }
