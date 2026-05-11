import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseUUIDPipe } from '@nestjs/common';
import { SucursalesService } from './sucursales.service';
import { CreateSucursalesDto } from './dto/create-sucursale.dto';
import { UpdateSucursaleDto } from './dto/update-sucursale.dto';
import { PaginationDto } from 'src/common';

@Controller('sucursales')
export class SucursalesController {
  constructor(private readonly sucursalesService: SucursalesService) {}

  @Post('create')
  create(@Body() createSucursaleDto: CreateSucursalesDto) {
    return this.sucursalesService.create(createSucursaleDto);
  }

  @Get('findAll')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.sucursalesService.findAll(paginationDto);
  }

  @Get('findB/:id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.sucursalesService.findOne(id);
  }

  @Patch('update/:id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateSucursaleDto: UpdateSucursaleDto) {
    return this.sucursalesService.update(id, updateSucursaleDto);
  }

  @Delete('delete/:id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.sucursalesService.remove(id);
  }
}
