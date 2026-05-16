import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsUUID, Min } from 'class-validator';

export class CreateDetallePedidoDto {
  @ApiProperty({ description: 'ID del producto' })
  @IsUUID()
  @IsNotEmpty()
  productoId!: string; // <-- AHORA ES OBLIGATORIO

  @ApiProperty({ description: 'ID del pedido al que pertenece' })
  @IsUUID()
  @IsOptional()
  pedidosId?: string; // Opcional porque se crea anidado desde el Pedido

  @ApiProperty({ example: 5, description: 'Cantidad de productos' })
  @IsInt()
  @Min(1)
  cantidad!: number;

  @ApiProperty({ example: 850.50, description: 'Precio unitario' })
  @IsNumber()
  @Min(0)
  @IsOptional()
  precioUnitario?: number;
}