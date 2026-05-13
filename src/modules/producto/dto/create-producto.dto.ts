import { ApiProperty } from '@nestjs/swagger';
import { 
  IsNotEmpty, 
  IsNumber, 
  IsOptional, 
  IsString, 
  IsUUID, 
  Min, 
  IsBoolean, 
  IsEnum 
} from 'class-validator';
import { UnidadMedida } from '@prisma/client';

export class CreateProductoDto {
  @ApiProperty({
    description: 'Nombre del producto',
    example: 'Urea Granulada',
  })
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @ApiProperty({
    description: 'Descripción detallada',
    example: 'Fertilizante nitrogenado',
  })
  @IsString()
  @IsNotEmpty()
  descripcion!: string;

  @ApiProperty({
    description: 'Precio unitario',
    example: 850.50,
  })
  @IsNumber()
  @Min(0)
  precio!: number;

  @ApiProperty({
    description: 'Unidad de medida',
    enum: UnidadMedida,
    example: 'KILOGRAMOS',
  })
  @IsEnum(UnidadMedida)
  unidadMedida!: UnidadMedida;

  @ApiProperty({
    description: 'Dosis recomendada por hectárea',
    example: 150.5,
  })
  @IsNumber()
  @Min(0)
  dosisPorHectarea!: number;

  @ApiProperty({
    description: 'Instrucciones de aplicación',
    example: 'Aplicar en suelo húmedo',
  })
  @IsString()
  @IsNotEmpty()
  instruccionesUso!: string;

  @ApiProperty({
    description: 'ID de la marca (UUID)',
  })
  @IsUUID()
  marcaId!: string;

  @ApiProperty({
    description: 'ID de la categoría (UUID)',
  })
  @IsUUID()
  categoriaId!: string;

  @ApiProperty({
    description: 'ID del proveedor (UUID)',
  })
  @IsUUID()
  proveedorId!: string;

  @ApiProperty({
    description: 'Estado de disponibilidad',
    default: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  disponible?: boolean;
}