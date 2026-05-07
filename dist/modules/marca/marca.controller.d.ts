import { MarcaService } from './marca.service';
import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import { PaginationDto } from 'src/common';
export declare class MarcaController {
    private readonly marcaService;
    constructor(marcaService: MarcaService);
    create(createMarcaDto: CreateMarcaDto): Promise<import("@nestjs/common").HttpException | {
        id: string;
        nombre: string;
    }>;
    findAll(PaginationDto: PaginationDto): Promise<{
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
