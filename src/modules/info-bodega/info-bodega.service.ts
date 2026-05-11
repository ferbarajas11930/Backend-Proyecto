import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateInfoBodegaDto } from './dto/create-info-bodega.dto';
import { UpdateInfoBodegaDto } from './dto/update-info-bodega.dto';
import { PrismaExceptionHandlerService } from 'src/common/prisma-exception-handler/prisma-exception-handler.service';
import { PrismaService } from 'src/database/prisma.service';
import { PaginationDto } from 'src/common';

@Injectable()
export class InfoBodegaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandler: PrismaExceptionHandlerService,
  ) {}


  async create(createInfoBodegaDto: CreateInfoBodegaDto) {
       try {
      const existingCount = await this.prisma.infoBodega.count();

      if (existingCount > 0) {
        throw new HttpException(
          {
            statusCode: HttpStatus.BAD_REQUEST,
            message:
              'Solo se permite un registro en este módulo de info bodega.',
            error: 'Bad Request',
          },
          HttpStatus.BAD_REQUEST,
        );
      }

      const infoBodega = await this.prisma.infoBodega.create({
        data: createInfoBodegaDto,
      });
      return infoBodega;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw this.prismaExceptionHandler.handleDBException(error);
    }

  }

  async findAll(paginationDto: PaginationDto) {
    const total = await this.prisma.infoBodega.count();
    const paginaActual = paginationDto.page || 1;
    const porPagina = paginationDto.limit || 10;

    return {
      data: await this.prisma.infoBodega.findMany({
        skip: (paginaActual - 1) * porPagina,
        take: porPagina,
        orderBy: { nombre: "asc" },
        where: { disponible: true },
      }),
      meta: {
        total,
        pagina: paginaActual,
        registros: porPagina,
        totalPaginas: Math.ceil(total / porPagina)
      }
    }
  }

  async findOne(id: string) {
    try {
      const infoBodega = await this.prisma.infoBodega.findFirst({
        where: { id },
      });
      if (!infoBodega) {
        throw {
          statusCode: HttpStatus.NOT_FOUND,
          message: `Info Bodega con el id ${id} no encontrado`,
        };
      }
      return infoBodega;
    } catch (error) {
      return this.prismaExceptionHandler.handleDBException(error);
    }
  }

    async update(id: string, updateInfoBodegaDto: UpdateInfoBodegaDto) {
    try {
      return await this.prisma.infoBodega.update({
        where: { id },
        data: updateInfoBodegaDto,
      });
    } catch (error) {
      return this.prismaExceptionHandler.handleDBException(error);
    }
  }

    async remove(id: string) {
    try {
      await this.prisma.infoBodega.delete({ where: { id } });
      return { message: `Info Bodega con el id ${id} ha sido eliminado` };
    } catch (error) {
      return this.prismaExceptionHandler.handleDBException(error);
    }
  }
  }



