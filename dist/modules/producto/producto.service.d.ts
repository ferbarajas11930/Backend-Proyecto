import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { PaginationDto, PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';
export declare class ProductoService {
    private readonly prisma;
    private readonly prismaExceptionHandlerService;
    constructor(prisma: PrismaService, prismaExceptionHandlerService: PrismaExceptionHandlerService);
    create(createProductoDto: CreateProductoDto): Promise<any>;
    findAll(paginationDto: PaginationDto): Promise<{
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
