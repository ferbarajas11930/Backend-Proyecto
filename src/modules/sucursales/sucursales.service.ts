import { HttpStatus, Injectable } from '@nestjs/common';
import { UpdateSucursaleDto } from './dto/update-sucursale.dto';
import { PaginationDto, PrismaExceptionHandlerService } from 'src/common';
import { PrismaService } from 'src/database/prisma.service';
import { CreateSucursalesDto } from './dto/create-sucursale.dto';

@Injectable()
export class SucursalesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandler: PrismaExceptionHandlerService,
  ) {}
  async create(createSucursaleDto: CreateSucursalesDto) {
    try {
      return await this.prisma.sucursales.create({
        data: createSucursaleDto,
      })
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }

  async findAll(paginationDto: PaginationDto) {
    const total = await this.prisma.sucursales.count();
    const paginaActual = paginationDto.page || 1;
    const porPagina = paginationDto.limit || 10;

    return {
      data: await this.prisma.sucursales.findMany({
        skip: (paginaActual - 1) * porPagina,
        take: porPagina,
        orderBy: { nombre: 'asc' },
        where: { disponible: true },
      }),
      meta: {
        total,
        pagina: paginaActual,
        registro: porPagina,
        totalPaginas: Math.ceil(total / porPagina),
      },
    };
  }

  async findOne(id: string) {
    const sucursal = await this.prisma.sucursales.findUnique({
      where: { id },
    });
    if (!sucursal) {
      throw {
        statusCode: HttpStatus.NOT_FOUND,
        message: `Sucursal con el id ${id} no fue encontrada`,
      };
    }
    return sucursal;
  }

  async update(id: string, updateSucursaleDto: UpdateSucursaleDto) {
    try {
      await this.findOne(id)
      return await this.prisma.sucursales.update({
        where: { id },
        data: updateSucursaleDto
      })
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      await this.findOne(id);
      return await this.prisma.sucursales.delete({
        where: { id }
      }); 
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }
}
