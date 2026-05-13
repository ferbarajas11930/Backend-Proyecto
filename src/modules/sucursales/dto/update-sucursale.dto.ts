import { PartialType } from '@nestjs/swagger';
import { CreateSucursalDto } from './create-sucursale.dto';

export class UpdateSucursaleDto extends PartialType(CreateSucursalDto) {}
