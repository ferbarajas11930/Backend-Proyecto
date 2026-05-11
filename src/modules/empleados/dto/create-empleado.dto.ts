import { IsDateString, IsString, IsUUID } from 'class-validator';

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
