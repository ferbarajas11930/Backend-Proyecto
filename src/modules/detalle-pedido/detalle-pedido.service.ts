import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { CreateDetallePedidoDto } from './dto/create-detalle-pedido.dto';
import { UpdateDetallePedidoDto } from './dto/update-detalle-pedido.dto';
import { PaginationDto, PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class DetallePedidoService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandler: PrismaExceptionHandlerService,
  ) {}
  
  async create(createDetallePedidoDto: CreateDetallePedidoDto) {
    try {
      const productos = await this.prisma.producto.findUnique({
        where: { id: createDetallePedidoDto.productoId },
      });
      if (!productos) {
        throw new NotFoundException(
          `El producto con ID ${createDetallePedidoDto.productoId} no existe`,
        );
      }

      return await this.prisma.detallePedido.create({
        data: {
          productoId: createDetallePedidoDto.productoId,
          cantidad: createDetallePedidoDto.cantidad,
          precioUnitario:
            createDetallePedidoDto.precioUnitario ?? productos.precio,
          pedidosId: createDetallePedidoDto.pedidosId!, // Validado en runtime
        },
        include: {
          producto: true,
          pedidos: true,
        },
      });
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }

  async findAll(paginationDto: PaginationDto) {
    const total = await this.prisma.detallePedido.count();
    const paginaActual = paginationDto.page || 1;
    const porPagina = paginationDto.limit || 10;

    return {
      data: await this.prisma.detallePedido.findMany({
        skip: (paginaActual - 1) * porPagina,
        take: porPagina,
        include: { pedidos: true, producto: true },
      }),
    };
  }

  async findOne(id: string) {
    const detalle = await this.prisma.detallePedido.findUnique({
      where: { id },
      include: { pedidos: true, producto: true },
    });
    if (!detalle) {
      throw {
        statusCode: HttpStatus.NOT_FOUND,
        message: `Detalle de pedido con el id ${id} no fue encontrado`,
      };
    }
    return detalle;
  }

  async update(id: string, updateDetallePedidoDto: UpdateDetallePedidoDto) {
    try {
      await this.findOne(id);
      return await this.prisma.detallePedido.update({
        where: { id },
        data: updateDetallePedidoDto,
      });
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      await this.findOne(id);
      return await this.prisma.detallePedido.delete({ where: { id } });
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }
}
