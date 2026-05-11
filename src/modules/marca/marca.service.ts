import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import { PaginationDto, PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class MarcaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandlerService: PrismaExceptionHandlerService
  ) { }
  async create(createMarcaDto: CreateMarcaDto) {
    try {
      const marca = await this.prisma.marca.create({
        data: createMarcaDto,
      })
      return marca;
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }

  async findAll() {
    const totalPaginas = await this.prisma.marca.count({
      where: { disponible: true }
    });
    const paginaActual = 1;
    const porPagina = 10;

    return {
      data: await this.prisma.marca.findMany({
        skip: (paginaActual - 1) * porPagina,
        take: porPagina,
        where: { disponible: true }, // <-- Filtro Soft Delete
        //orderBy: { nombreCategoria: 'asc' }
        orderBy: {nombre: "asc"}
      }),
      meta: { totalPaginas, paginaActual, porPagina }
    }
  }

  async findOne(id: string) {
    const marca = await this.prisma.marca.findUnique({
      where: { id },
    })

    if (!marca) {
      throw {
        statusCode: HttpStatus.NOT_FOUND,
        message: `La marca con el ID: ${id} no encontrada o no disponible`,
      }
    }

    return marca
  }

  async update(id: string, updateMarcaDto: UpdateMarcaDto) {
    try {
      return await this.prisma.marca.update({
        where: { id },
        data: updateMarcaDto,
      })
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }

  async remove(id: string) {
    try {
      await this.findOne(id)

      return this.prisma.marca.update({
        where: { id },
        data: { disponible: false }
      })
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }
}
