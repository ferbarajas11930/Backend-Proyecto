import { PartialType } from '@nestjs/swagger';
import { CreateSucursalesDto } from './create-sucursale.dto';

export class UpdateSucursaleDto extends PartialType(CreateSucursalesDto) {}
