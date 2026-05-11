import { Injectable } from '@nestjs/common';
import { CreateDetallePedidoDto } from './dto/create-detalle-pedido.dto';
import { UpdateDetallePedidoDto } from './dto/update-detalle-pedido.dto';
import { PaginationDto, PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class DetallePedidoService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandler: PrismaExceptionHandlerService,
  ) {}
  
  async create(createDetallePedidoDto: CreateDetallePedidoDto) {
    
  }

  async findAll(paginationDto: PaginationDto) {
    
  }

  async findOne(id: string) {
    
  }

  async update(id: string, updateDetallePedidoDto: UpdateDetallePedidoDto) {
    
  }

  async remove(id: string) {
    
  }
}
