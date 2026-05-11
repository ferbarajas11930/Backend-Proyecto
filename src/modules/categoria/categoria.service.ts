import { HttpStatus, Injectable } from '@nestjs/common';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { PaginationDto, PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';
import { CreateCajaDto } from '../cajas/dto/create-caja.dto';

@Injectable()
export class CategoriaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandler: PrismaExceptionHandlerService,
  ) {}

  async create(createCajaDto: CreateCajaDto) {
    try {
      return await this.prisma.cajas.create({
        data: createCajaDto,
        include: { ticket: true },
      });
    } catch (error) {
      return this.prismaExceptionHandler.handleDBException(error);
    }
  }

    async findAll(paginationDto: PaginationDto) {
    const totalPaginas = await this.prisma.categoria.count({ where: { disponible: true } });

    const paginaActual = paginationDto.page || 1;
    const porPagina = paginationDto.limit || 10;

    return {
      data: await this.prisma.categoria.findMany({
        where: { disponible: true },
        skip: (paginaActual - 1) * porPagina,
        take: porPagina,
        orderBy: {
          nombre: 'asc',
        },
      }),
      meta: {
        total: totalPaginas,
        pagina: paginaActual,
        registros: porPagina,
        totalPaginas: Math.ceil(totalPaginas / porPagina),
      },
    };
  }

  async findOne(id: string) {
    const categoria = await this.prisma.categoria.findFirst({
      where: { id, disponible: true },
    });

    if (!categoria) {
      throw {
        statusCode: HttpStatus.NOT_FOUND,
        message: `Categoría con el ID ${id} no encontrada o no está disponible`,
      };
    }
    return categoria;
  }

  async update(id: string, updateCategoriaDto: UpdateCategoriaDto) {
    try {
      return await this.prisma.categoria.update({
        where: { id },
        data: updateCategoriaDto,
      });
    } catch (error) {
      return this.prismaExceptionHandler.handleDBException(error);
    }
  }

  async remove(id: string) {
    try {
      await this.findOne(id);

      return await this.prisma.categoria.update({
        where: { id },
        data: { disponible: false },
      });
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }
}
