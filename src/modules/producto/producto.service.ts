import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { PaginationDto, PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class ProductoService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandlerService: PrismaExceptionHandlerService,
  ) { }
  async create(createProductoDto: CreateProductoDto) {
    try {
      const productos = await this.prisma.producto.create({
        data: createProductoDto
      });
      return productos;
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
    const totalPaginas = await this.prisma.producto.count({
      where: { disponible: true }
    })

    const paginaActual = 1;
    const porPagina = 10;

    return {
      data: await this.prisma.producto.findMany({
        skip: (paginaActual - 1) * porPagina,
        take: porPagina,
        where: { disponible: true }, // <-- Filtro Soft Delete
        orderBy: { nombre: 'asc' }
      }),
      meta: { totalPaginas, paginaActual, porPagina }
    }
  }

  async findOne(id: string) {
    const producto = await this.prisma.producto.findFirst({
      where: { id, disponible: true }
    });
    if (!producto)
      throw {
        statusCode: HttpStatus.NOT_FOUND,
        message: `Producto con el ID: ${id} no encontrado o no disponible.`
      }
    return producto;
  }

  async update(id: string, updateProductoDto: UpdateProductoDto) {
    try {
      return await this.prisma.producto.update({
        where: { id },
        data: updateProductoDto,
      })
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.producto.update({
        where: { id },
        data: { disponible: false }
      });
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }
}
