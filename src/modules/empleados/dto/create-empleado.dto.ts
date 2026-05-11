import { IsDateString } from 'class-validator/types/decorator/string/IsDateString';
import { IsUUID } from 'class-validator/types/decorator/string/IsUUID';
import { IsString } from 'class-validator/types/decorator/typechecker/IsString';

export class CreateEmpleadoDto {
  @IsString()
  nombre!: string;

  @IsString()
  apellido!: string;

  @IsString()
  puesto!: string;

  @IsDateString()
  fechaNacimiento!: string;

  @IsString()
  domicilio!: string;

  @IsString()
  telefono!: string;

  @IsString()
  correo!: string;

  @IsString()
  numEmergencia!: string;

  @IsString()
  genero!: string;

  @IsUUID()
  sucursalId!: string;
}
