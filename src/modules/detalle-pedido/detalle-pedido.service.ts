import { Injectable } from '@nestjs/common';
import { CreateDetallePedidoDto } from './dto/create-detalle-pedido.dto';
import { UpdateDetallePedidoDto } from './dto/update-detalle-pedido.dto';
import { PaginationDto } from 'src/common';

@Injectable()
export class DetallePedidoService {

  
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
