import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { CategoriaService } from '../categoria.service';
import { CreateCategoriaDto } from '../dto/create-categoria.dto';
import { UpdateCategoriaDto } from '../dto/update-categoria.dto';
import { PaginationDto } from 'src/common';


@Controller('categoria')
export class CategoriaController {
  constructor(private readonly categoriasMenuService: CategoriaService) {}
@Post('create')
  create(@Body() createCategoriaDto: CreateCategoriaDto) {
    return this.categoriasMenuService.create(createCategoriaDto);
  }

  @Get('findAll')findAll(@Query() paginationDto: PaginationDto) {
    return this.categoriasMenuService.findAll(paginationDto);
  }

  @Get('findOne/:id')
  findOne(@Param('id') id: string) {
    return this.categoriasMenuService.findOne(id);
  }

  @Patch('update/:id')
  update(@Param('id') id: string, @Body() updateCategoriasMenuDto: UpdateCategoriaDto) {
    return this.categoriaService.update(id, updateCategoriasMenuDto);
  }

  @Delete('remove/:id')
  remove(@Param('id') id: string) {
    return this.categoriasMenuService.remove(id);
  }

  @Patch('restore/:id')
  restore(@Param('id') id: string) {
    return this.categoriaServiceice.restore(id);
  }
}