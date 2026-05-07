import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { PaginationDto } from 'src/common';
export declare class ProductoController {
    private readonly productoService;
    constructor(productoService: ProductoService);
    create(createProductoDto: CreateProductoDto): Promise<any>;
    findAll(PaginationDto: PaginationDto): Promise<{
        data: any;
        meta: {
            totalPaginas: any;
            paginaActual: number;
            porPagina: number;
        };
    }>;
    findOne(id: string): Promise<any>;
    update(id: string, updateProductoDto: UpdateProductoDto): Promise<any>;
    remove(id: string): Promise<import("@nestjs/common").HttpException | undefined>;
}
