import { Module } from '@nestjs/common';
import { ProveedorService } from './proveedor.service';
import { ProveedorController } from './proveedor.controller';
import { PrismaExceptionHandlerService } from 'src/common';

@Module({
    controllers: [ProveedorController],
    providers: [ProveedorService, PrismaExceptionHandlerService],
})

export class ProveedorModule {}
