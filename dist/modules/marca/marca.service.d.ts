import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import { PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';
export declare class MarcaService {
    private readonly prisma;
    private readonly prismaExceptionHandlerService;
    constructor(prisma: PrismaService, prismaExceptionHandlerService: PrismaExceptionHandlerService);
    create(createMarcaDto: CreateMarcaDto): Promise<import("@nestjs/common").HttpException | {
        id: string;
        nombre: string;
    }>;
    findAll(): Promise<{
        data: {
            id: string;
            nombre: string;
        }[];
        meta: {
            totalPaginas: number;
            paginaActual: number;
            porPagina: number;
        };
    }>;
    findOne(id: string): Promise<{
        id: string;
        nombre: string;
    }>;
    update(id: string, updateMarcaDto: UpdateMarcaDto): Promise<import("@nestjs/common").HttpException | {
        id: string;
        nombre: string;
    }>;
    remove(id: string): Promise<import("@nestjs/common").HttpException | {
        id: string;
        nombre: string;
    }>;
}
