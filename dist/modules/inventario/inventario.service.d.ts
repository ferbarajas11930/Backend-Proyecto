import { CreateInventarioDto } from './dto/create-inventario.dto';
import { UpdateInventarioDto } from './dto/update-inventario.dto';
import { PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';
export declare class InventarioService {
    private readonly prisma;
    private readonly prismaExceptionHandlerService;
    constructor(prisma: PrismaService, prismaExceptionHandlerService: PrismaExceptionHandlerService);
    create(createInventarioDto: CreateInventarioDto): Promise<import("@nestjs/common").HttpException | {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        disponible: boolean;
        productoId: string;
        cantidad: number;
    }>;
    findAll(): Promise<{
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
