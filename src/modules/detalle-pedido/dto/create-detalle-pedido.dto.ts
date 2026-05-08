export class CreateDetallePedidoDto {
  @IsUUID()
  @IsString()
  productoId: string;

  @IsInt()
  @Min(1, { message: 'La cantidad debe ser mayor o igual a 1' })
  cantidad: number;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  extras?: string[];

  @IsNumber()
  @Min(0, { message: 'El precio unitario debe ser mayor a 0' })
  precioUnitario: float;

  @IsUUID()
  @IsString()
  sucursalId: string;

  @IsUUID()
  @IsString()
  @IsOptional()
  productoId?: string;

  @IsUUID()
  @IsString()
  @IsOptional()
  pedidosId?: string;
}
