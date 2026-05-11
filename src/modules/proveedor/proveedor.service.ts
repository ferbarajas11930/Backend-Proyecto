import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateProveedoresDto} from './dto/create-proveedor.dto';
import { UpdateProveedorDto } from './dto/update-proveedor.dto';
import { PrismaService } from "src/database/prisma.service";
import { PaginationDto, PrismaExceptionHandlerService } from "src/common";

@Injectable()
export class ProveedorService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandler: PrismaExceptionHandlerService,
  ) { }

  async create(createProveedoresDto: CreateProveedoresDto) {
    try {
      const proveedor = await this.prisma.proveedor.create({
      data: createProveedoresDto
      })
      return proveedor;
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }

  async findAll(paginationDto: PaginationDto) {
    // Contar solo los proveedores disponibles
    const totalPaginas = await this.prisma.proveedor.count({
      where: { disponible: true }  // Filtro de Soft Delete
    })
    const paginaActual = paginationDto.page || 1;
    const porPagina = paginationDto.limit || 10;

    return {
      data: await this.prisma.proveedor.findMany({
        skip: (paginaActual - 1) * porPagina,
        take: porPagina,
        where: { disponible: true }, // Filtro de Soft Delete
        orderBy: { nombre: 'asc' }
      }),
      meta: {
        total: totalPaginas,
        pagina: paginaActual,
        registro: porPagina,
        totalPaginas: Math.ceil(totalPaginas / porPagina)
      }
    }
  }

  async findOne(id: string) {
    // Buscar proveedor que esté disponible
    const proveedor = await this.prisma.proveedor.findFirst({
      where: { id, disponible: true }  // Filtro de Soft Delete
    })

    if (!proveedor) {
      throw {
        statusCode: HttpStatus.NOT_FOUND,
        message: `Proveedor con el ID ${id} no encontrado o no está disponible`
      }
    }
    return proveedor;
  }

  async update(id: string, updateProveedorDto: UpdateProveedorDto) {
    try {
      // Verificamos primero si existe y está disponible
      await this.findOne(id);

      // Actualizamos el campo disponible a false en lugar de borrar
      return await this.prisma.proveedor.update({
        where: { id },
        data: updateProveedorDto  // Filtro de Soft Delete
      });
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      // Verificamos primero si existe y está disponible
      await this.findOne(id);

      // Actualizamos el campo disponible a false en lugar de borrar
      return await this.prisma.proveedor.update({
        where: { id },
        data: { disponible: false }  // Filtro de Soft Delete
      });
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }
}
