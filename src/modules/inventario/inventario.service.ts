import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateInventarioDto } from './dto/create-inventario.dto';
import { UpdateInventarioDto } from './dto/update-inventario.dto';
import { PaginationDto, PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class InventarioService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandlerService: PrismaExceptionHandlerService
  ) { }
  async create(createInventarioDto: CreateInventarioDto) {
    try {
      const inventario = await this.prisma.inventario.create({
        data: createInventarioDto,
      })
      return inventario;
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }

  async findAll() {
    const totalPaginas = await this.prisma.inventario.count({
      where: { disponible: true }
    });
    const paginaActual = 1;
    const porPagina = 10;

    return {
      data: await this.prisma.inventario.findMany({
        skip: (paginaActual - 1) * porPagina,
        take: porPagina,
        where: { disponible: true }, // <-- Filtro Soft Delete
        orderBy: {
          producto: { categoria: { nombre: 'asc' } }
        }
      }),
      meta: { totalPaginas, paginaActual, porPagina }
    }

  }

  async findOne(id: string) {
    const inventario = await this.prisma.inventario.findUnique({
      where: { id },
    })

    if (!inventario) {
      throw {
        statusCode: HttpStatus.NOT_FOUND,
        message: `El inventario con el ID: ${id} no encontrado o no disponible`,
      }
    }

    return inventario
  }

  async update(id: string, updateInventarioDto: UpdateInventarioDto) {
    try {
      return await this.prisma.inventario.update({
        where: { id },
        data: updateInventarioDto,
      })
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }

  async remove(id: string) {
    try {
      await this.findOne(id)

      return this.prisma.inventario.update({
        where: { id },
        data: { disponible: false }
      })
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }
}
