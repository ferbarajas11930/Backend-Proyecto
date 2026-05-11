import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { InfoBodegaService } from './info-bodega.service';
import { CreateInfoBodegaDto } from './dto/create-info-bodega.dto';
import { UpdateInfoBodegaDto } from './dto/update-info-bodega.dto';
import { PaginationDto } from 'src/common';

@Controller('info-bodega')
export class InfoBodegaController {
  constructor(private readonly infoBodegaService: InfoBodegaService) {}

  @Post('create')
  create(@Body() createInfoBodegaDto: CreateInfoBodegaDto) {
    return this.infoBodegaService.create(createInfoBodegaDto);
  }

  @Get('findAll')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.infoBodegaService.findAll(paginationDto);
  }

  @Get('findB/:id')
  findOne(@Param('id') id: string) {
    return this.infoBodegaService.findOne(id);
  }

  @Patch('update/:id')
  update(@Param('id') id: string, @Body() updateInfoBodegaDto: UpdateInfoBodegaDto) {
    return this.infoBodegaService.update(id, updateInfoBodegaDto);
  }

  @Delete('delete/:id')
  remove(@Param('id') id: string) {
    return this.infoBodegaService.remove(id);
  }
}
