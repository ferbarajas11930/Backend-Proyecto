import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe, Query, ParseFloatPipe } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { PaginationDto } from 'src/common';

@Controller('producto')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) { }

  @Post('create')
  create(@Body() createProductoDto: CreateProductoDto) {
    return this.productoService.create(createProductoDto);
  }

  @Get('findAll')
  findAll(@Query() PaginationDto: PaginationDto) {
    return this.productoService.findAll(PaginationDto);
  }

  @Get('findB/:id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.productoService.findOne(id);
  }

  @Patch('update/:id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateProductoDto: UpdateProductoDto) {
    return this.productoService.update(id, updateProductoDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.productoService.remove(id);
  }

@Get(':id/calcular-dosis')
  calcularDosis(
    @Param('id', ParseUUIDPipe) id: string,
    @Query('area', ParseFloatPipe) area: number,
    @Query('unidad') unidad: 'HECTAREAS' | 'METROS_CUADRADOS' = 'HECTAREAS'
  ) {
    // Validamos que la unidad sea correcta, si no, lanzamos error (Opcional pero recomendado)
    if (unidad !== 'HECTAREAS' && unidad !== 'METROS_CUADRADOS') {
      unidad = 'HECTAREAS'; // Fallback seguro
    }
    return this.productoService.calcularDosis(id, area, unidad);
  }

}
