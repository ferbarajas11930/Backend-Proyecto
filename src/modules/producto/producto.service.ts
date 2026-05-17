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
  ) {}
  async create(createProductoDto: CreateProductoDto) {
    try {
      const productos = await this.prisma.producto.create({
        data: createProductoDto,
      });
      return productos;
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
    const totalPaginas = await this.prisma.producto.count({
      where: { disponible: true },
    });

    const paginaActual = 1;
    const porPagina = 10;

    return {
      data: await this.prisma.producto.findMany({
        skip: (paginaActual - 1) * porPagina,
        take: porPagina,
        where: { disponible: true }, // <-- Filtro Soft Delete
        orderBy: { nombre: 'asc' },
      }),
      meta: { totalPaginas, paginaActual, porPagina },
    };
  }

  async findOne(id: string) {
    const producto = await this.prisma.producto.findFirst({
      where: { id, disponible: true },
    });
    if (!producto)
      throw {
        statusCode: HttpStatus.NOT_FOUND,
        message: `Producto con el ID: ${id} no encontrado o no disponible.`,
      };
    return producto;
  }

  async update(id: string, updateProductoDto: UpdateProductoDto) {
    try {
      return await this.prisma.producto.update({
        where: { id },
        data: updateProductoDto,
      });
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.producto.update({
        where: { id },
        data: { disponible: false },
      });
    } catch (error) {
      return this.prismaExceptionHandlerService.handleDBException(error);
    }
  }

  //Metodo para la logica de negocio de la dosis recomendada por hectare

async calcularDosis(id: string, area: number, unidadArea: 'HECTAREAS' | 'METROS_CUADRADOS'){
  
    try {
      //1.- Buscamos el producto por su ID teutilizando el metodo de FindOne
      const producto = await this.findOne(id);

      //2.- Estandarizamos el area a hectarea
      const hectareasReales =
        unidadArea === 'METROS_CUADRADOS' ? area / 10000 : area;

      //3.- Calculamos la cantidad total nesesaria para el area dada utilizando la dosis recomendada por hectare del producto
      const cantidadTotal = producto.dosisPorHectarea * hectareasReales;

      //4.-Se devuelve un reporte claro y estructurado
      return {
        producto: producto.nombre,
        dosisBase: `${producto.dosisPorHectarea} ${producto.unidadMedida} por Hectárea`,
        areaSolicitada: `${area} ${unidadArea.replace('_', ' ')}`,
        resultado: {
          cantidadNecesaria: Number(cantidadTotal.toFixed(2)), // Redondeamos a 2 decimales
          unidad: producto.unidadMedida,
        },
        instrucciones: producto.instruccionesUso,
      };
    } catch (error) {
      this.prismaExceptionHandlerService.handleDBException(error);
      throw error; // Re-lanzamos el error para que el controlador pueda manejarlo adecuadamente
    }
  }
}
