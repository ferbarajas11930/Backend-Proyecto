import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsUUID, Min, IsBoolean } from 'class-validator';

export class CreateInventarioDto {
  @ApiProperty({ 
    description: 'ID del producto (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000' 
  })
  @IsUUID()
  @IsNotEmpty()
  productoId!: string;

  @ApiProperty({ 
    description: 'Cantidad física en existencia (piezas, sacos, litros)',
    example: 50 
  })
  @IsInt()
  @Min(0)
  @IsNotEmpty()
  cantidad!: number;

  @ApiProperty({ default: true })
  @IsBoolean()
  @IsOptional()
  disponible?: boolean;
}