import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InfoBodegaService } from './info-bodega.service';
import { CreateInfoBodegaDto } from './dto/create-info-bodega.dto';
import { UpdateInfoBodegaDto } from './dto/update-info-bodega.dto';

@Controller('info-bodega')
export class InfoBodegaController {
  constructor(private readonly infoBodegaService: InfoBodegaService) {}

  @Post()
  create(@Body() createInfoBodegaDto: CreateInfoBodegaDto) {
    return this.infoBodegaService.create(createInfoBodegaDto);
  }

  @Get()
  findAll() {
    return this.infoBodegaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.infoBodegaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInfoBodegaDto: UpdateInfoBodegaDto) {
    return this.infoBodegaService.update(+id, updateInfoBodegaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.infoBodegaService.remove(+id);
  }
}
