import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { UpdatePedidoDto } from './dto/update-pedido.dto';
import { PrismaService } from 'src/database/prisma.service';
import { PaginationDto, PrismaExceptionHandlerService } from 'src/common';

@Injectable()
export class PedidosService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandler: PrismaExceptionHandlerService,
  ) {}

  async create(createPedidoDto: CreatePedidoDto) {
    try {
      const { detalles, clienteId, sucursalId, estado } = createPedidoDto;

      // Mapeamos los detalles al formato exacto que Prisma exige para relaciones
      const detallesPrisma = detalles.map((detalle) => ({
        cantidad: detalle.cantidad,
        precioUnitario: detalle.precioUnitario ?? 0, // Si no viene, iniciamos en 0
        producto: { connect: { id: detalle.productoId } }, // ¡LA MANERA CORRECTA!
      }));

      return await this.prisma.pedidos.create({
        data: {
          cliente: { connect: { id: clienteId } },
          sucursal: { connect: { id: sucursalId } },
          estado: estado,
          detalles: {
            create: detallesPrisma,
          },
        },
      });
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }

  // ... (tus métodos findAll y findOne se quedan igual) ...

  async findAll(paginationDto: PaginationDto) {
    const total = await this.prisma.pedidos.count({
      where: { disponible: true },
    });
    const paginaActual = paginationDto.page || 1;
    const porPagina = paginationDto.limit || 10;

    return {
      data: await this.prisma.pedidos.findMany({
        skip: (paginaActual - 1) * porPagina,
        take: porPagina,
        orderBy: { fechaHora: 'asc' },
        where: { disponible: true },
        include: {
          cliente: true,
          sucursal: true,
          detalles: { include: { producto: true } },
        },
      }),
      meta: {
        total,
        pagina: paginaActual,
        registros: porPagina,
        totalPaginas: Math.ceil(total / porPagina),
      },
    };
  }

  async findOne(id: string) {
    const pedido = await this.prisma.pedidos.findUnique({
      where: {
        id: id,
      },
      include: {
        cliente: true,
        sucursal: true,
        detalles: { include: { producto: true } },
        ticket: true,
      },
    });
    if (!pedido) {
      throw {
        statusCode: HttpStatus.NOT_FOUND,
        message: `El pedido #${id} no existe`,
      };
    }
    return pedido;
  }

  async update(id: string, updatePedidoDto: UpdatePedidoDto) {
    try {
      const { detalles, clienteId, sucursalId, estado } = updatePedidoDto;

      // Creamos un objeto de tipo any para evadir el estricto XOR de Prisma
      // y solo le inyectamos los datos que sí vienen en la petición (evitando undefineds)
      const dataToUpdate: any = {};

      if (clienteId) dataToUpdate.cliente = { connect: { id: clienteId } };
      if (sucursalId) dataToUpdate.sucursal = { connect: { id: sucursalId } };
      if (estado) dataToUpdate.estado = estado;

      if (detalles) {
        dataToUpdate.detalles = {
          deleteMany: {}, // Primero limpiamos los detalles viejos
          create: detalles.map((detalle) => ({
            cantidad: detalle.cantidad,
            precioUnitario: detalle.precioUnitario ?? 0,
            producto: { connect: { id: detalle.productoId } }, // Conectamos el producto
          })),
        };
      }

      return await this.prisma.pedidos.update({
        where: { id },
        data: dataToUpdate,
      });
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const pedido = await this.prisma.pedidos.update({
        where: {
          id: id,
        },
        data: {
          disponible: false,
        },
      });
      if (pedido.disponible === false) {
        return {
          statusCode: HttpStatus.OK,
          message: `El pedido #${pedido.numeroPedido} se ha cancelado correctamente`,
        };
      }
      return pedido;
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }
}
