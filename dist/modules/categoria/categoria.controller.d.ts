import { CategoriaService } from './categoria.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { PaginationDto } from 'src/common';
export declare class CategoriaController {
    private readonly categoriaService;
    constructor(categoriaService: CategoriaService);
    create(createCategoriaDto: CreateCategoriaDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        nombre: string;
        descripcion: string;
    }>;
    findAll(PaginationDto: PaginationDto): Promise<{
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
