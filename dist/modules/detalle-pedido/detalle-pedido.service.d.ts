import { CreateDetallePedidoDto } from './dto/create-detalle-pedido.dto';
import { UpdateDetallePedidoDto } from './dto/update-detalle-pedido.dto';
import { PaginationDto } from 'src/common';
export declare class DetallePedidoService {
    create(createDetallePedidoDto: CreateDetallePedidoDto): Promise<void>;
    findAll(paginationDto: PaginationDto): Promise<void>;
    findOne(id: string): Promise<void>;
    update(id: string, updateDetallePedidoDto: UpdateDetallePedidoDto): Promise<void>;
    remove(id: string): Promise<void>;
}
