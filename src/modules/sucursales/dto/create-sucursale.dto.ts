import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";


export class CreateSucursalDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Nombre de la sucursal',
    example: 'Sucursal Centro',
  })
  nombre!: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Dirección de la sucursal',
    example: 'Calle Principal 123',
  })
  direccion!: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Teléfono de la sucursal',
    example: '555-1234',
  })
  telefono!: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Municipio de la sucursal',
    example: 'Ciudad de México',
  })
  municipio!: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Estado de la sucursal',
    example: 'Distrito Federal',
  })
  estado!: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Código postal de la sucursal',
    example: '06000',
  })
  cp!: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Horario de la sucursal',
    example: 'Lunes a viernes 9:00-18:00',
  })
  horario!: string;
}
