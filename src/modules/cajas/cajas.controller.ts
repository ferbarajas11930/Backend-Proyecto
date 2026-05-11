import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { CajasService } from './cajas.service';
import { CreateCajaDto } from './dto/create-caja.dto';
import { UpdateCajaDto } from './dto/update-caja.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('cajas')
export class CajasController {
  constructor(private readonly cajasService: CajasService) {}

  @Post('create')
  create(@Body() createCajaDto: CreateCajaDto) {
    return this.cajasService.create(createCajaDto);
  }

  @Get('findAll')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.cajasService.findAll(paginationDto);
  }

  @Get('findB/:id')
  findOne(@Param('id') id: string) {
    return this.cajasService.findOne(id);
  }

  @Patch('update/:id')
  update(@Param('id') id: string, @Body() updateCajaDto: UpdateCajaDto) {
    return this.cajasService.update(id, updateCajaDto);
  }

  @Delete('delete/:id')
  remove(@Param('id') id: string) {
    return this.cajasService.remove(id);
  }
}
