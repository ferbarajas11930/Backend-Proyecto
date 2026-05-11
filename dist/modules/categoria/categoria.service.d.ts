import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';
import { CreateCajaDto } from '../cajas/dto/create-caja.dto';
export declare class CategoriaService {
    private readonly prisma;
    private readonly prismaExceptionHandler;
    constructor(prisma: PrismaService, prismaExceptionHandler: PrismaExceptionHandlerService);
    create(createCajaDto: CreateCajaDto): Promise<import("@nestjs/common").HttpException | ({
        ticket: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            formaPago: import("@prisma/client").$Enums.FormaPago;
            numeroTicket: number;
            fechaHora: Date;
            cliente: string;
            subtotal: number;
            iva: number;
            total: number;
            descuento: number;
            tarifaEnvio: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        ticketId: string;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        numeroCaja: number;
        fechaPago: Date;
    })>;
    findAll(): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            disponible: boolean;
            nombre: string;
            descripcion: string;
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
        nombre: string;
        descripcion: string;
    }>;
    update(id: string, updateCategoriaDto: UpdateCategoriaDto): Promise<import("@nestjs/common").HttpException | {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        disponible: boolean;
        nombre: string;
        descripcion: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        disponible: boolean;
        nombre: string;
        descripcion: string;
    }>;
}
