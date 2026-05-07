import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';
export declare class CategoriaService {
    private readonly prisma;
    private readonly prismaExceptionHandler;
    constructor(prisma: PrismaService, prismaExceptionHandler: PrismaExceptionHandlerService);
    create(createCategoriaDto: CreateCategoriaDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        nombre: string;
        descripcion: string;
    }>;
    findAll(): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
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
        nombre: string;
        descripcion: string;
    }>;
    update(id: string, updateCategoriaDto: UpdateCategoriaDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        nombre: string;
        descripcion: string;
    } | undefined>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        nombre: string;
        descripcion: string;
    }>;
}
