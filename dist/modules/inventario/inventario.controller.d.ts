import { InventarioService } from './inventario.service';
import { CreateInventarioDto } from './dto/create-inventario.dto';
import { UpdateInventarioDto } from './dto/update-inventario.dto';
import { PaginationDto } from 'src/common';
export declare class InventarioController {
    private readonly inventarioService;
    constructor(inventarioService: InventarioService);
    create(createInventarioDto: CreateInventarioDto): Promise<import("@nestjs/common").HttpException | {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        disponible: boolean;
        productoId: string;
        cantidad: number;
    }>;
    findAll(PaginationDto: PaginationDto): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            disponible: boolean;
            productoId: string;
            cantidad: number;
        }[];
        meta: {
            totalPaginas: number;
            paginaActual: number;
            porPagina: number;
        };
    }>;
    findOne(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        disponible: boolean;
        productoId: string;
        cantidad: number;
    }>;
    update(id: string, updateInventarioDto: UpdateInventarioDto): Promise<import("@nestjs/common").HttpException | {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        disponible: boolean;
        productoId: string;
        cantidad: number;
    }>;
    remove(id: string): Promise<import("@nestjs/common").HttpException | {
        id: string;
        nombre: string;
    }>;
}
