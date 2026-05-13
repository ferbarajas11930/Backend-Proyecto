import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCategoriaDto {
  @ApiProperty({ example: 'Fertilizantes', examples: ['Fertilizantes', 'Pesticidas', 'Semillas'] })
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @ApiProperty({ example: 'Productos para nutrición vegetal', examples: ['Productos para nutrición vegetal', 'Productos para control de plagas'] })
  @IsString()
  @IsNotEmpty()
  descripcion!: string;

  @ApiProperty({ default: true })
  @IsBoolean()
  @IsOptional()
  disponible?: boolean;
}