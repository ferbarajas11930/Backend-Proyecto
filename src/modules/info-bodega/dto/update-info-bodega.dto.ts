import { PartialType } from '@nestjs/swagger';
import { CreateInfoBodegaDto } from './create-info-bodega.dto';

export class UpdateInfoBodegaDto extends PartialType(CreateInfoBodegaDto) {}
