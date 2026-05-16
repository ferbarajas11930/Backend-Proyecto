import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsUUID, Min, IsBoolean } from 'class-validator';

export class CreateInventarioDto {
  @ApiProperty({ description: 'ID del producto (UUID)' })
  @IsUUID()
  @IsNotEmpty()
  productoId!: string;

  @ApiProperty({ description: 'ID de la sucursal (UUID)' })
  @IsUUID()
  @IsNotEmpty()
  sucursalId!: string; // <-- ¡NUEVO CAMPO REQUERIDO!

  @ApiProperty({ description: 'Cantidad física en existencia' })
  @IsInt()
  @Min(0)
  @IsNotEmpty()
  cantidad!: number;

  @ApiProperty({ default: true })
  @IsBoolean()
  @IsOptional()
  disponible?: boolean;
}