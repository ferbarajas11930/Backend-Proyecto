import { Module } from '@nestjs/common';
import { CategoriaService } from './categoria.service';
import { CategoriaController } from './categoria.controller';
import { PrismaExceptionHandlerService } from 'src/common';

@Module({
  controllers: [CategoriaController],
  providers: [CategoriaService, PrismaExceptionHandlerService],
})
export class CategoriaModule { }
