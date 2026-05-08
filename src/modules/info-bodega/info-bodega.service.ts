import { Injectable } from '@nestjs/common';
import { CreateInfoBodegaDto } from './dto/create-info-bodega.dto';
import { UpdateInfoBodegaDto } from './dto/update-info-bodega.dto';

@Injectable()
export class InfoBodegaService {
  create(createInfoBodegaDto: CreateInfoBodegaDto) {
    return 'This action adds a new infoBodega';
  }

  findAll() {
    return `This action returns all infoBodega`;
  }

  findOne(id: number) {
    return `This action returns a #${id} infoBodega`;
  }

  update(id: number, updateInfoBodegaDto: UpdateInfoBodegaDto) {
    return `This action updates a #${id} infoBodega`;
  }

  remove(id: number) {
    return `This action removes a #${id} infoBodega`;
  }
}
