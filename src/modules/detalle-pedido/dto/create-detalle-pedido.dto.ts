import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsUUID, Min } from 'class-validator';

export class CreateDetallePedidoDto {
  @ApiProperty({ description: 'ID del registro de inventario' })
  @IsUUID()
  @IsNotEmpty()
  inventarioId!: string;

  @ApiProperty({ example: 5, description: 'Cantidad de productos' })
  @IsInt()
  @Min(1)
  cantidad!: number;

  @ApiProperty({ example: 850.50, description: 'Precio unitario' })
  @IsNumber()
  @Min(0)
  precioUnitario!: number;

  @ApiProperty({ description: 'ID de la sucursal' })
  @IsUUID()
  @IsNotEmpty()
  sucursalId!: string;

  @ApiProperty({ description: 'ID del producto' })
  @IsUUID()
  @IsOptional()
  productoId?: string;
}