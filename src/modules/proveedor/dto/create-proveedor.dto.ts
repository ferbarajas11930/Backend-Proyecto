import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateProveedorDto {
  @IsString()
  @ApiProperty({ description: 'Nombre del proveedor' })
  nombre!: string;

 
  @IsOptional()
  @IsBoolean()
  disponible?: boolean;
}