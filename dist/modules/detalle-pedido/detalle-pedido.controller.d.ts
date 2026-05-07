import { DetallePedidoService } from './detalle-pedido.service';
import { CreateDetallePedidoDto } from './dto/create-detalle-pedido.dto';
import { UpdateDetallePedidoDto } from './dto/update-detalle-pedido.dto';
import { PaginationDto } from 'src/common';
export declare class DetallePedidoController {
    private readonly detallePedidoService;
    constructor(detallePedidoService: DetallePedidoService);
    create(createDetallePedidoDto: CreateDetallePedidoDto): Promise<void>;
    findAll(PaginationDto: PaginationDto): Promise<void>;
    findOne(id: string): Promise<void>;
    update(id: string, updateDetallePedidoDto: UpdateDetallePedidoDto): Promise<void>;
    remove(id: string): Promise<void>;
}
