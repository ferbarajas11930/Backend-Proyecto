import { IsArray, IsInt, IsNumber, IsOptional,IsString, IsUUID, Min } from "class-validator";

export class CreateDetallePedidoDto {
  @IsOptional()
  @IsString()
  inventarioId!: string;

  @IsInt()
  @Min(1, { message: 'La cantidad debe ser mayor o igual a 1' })
  cantidad!: number;


  @IsNumber()
  @Min(0, { message: 'El precio unitario debe ser mayor a 0' })
  precioUnitario?: number;

  @IsUUID()
  @IsString()
  sucursalId?: string;

  @IsUUID()
  @IsString()
  @IsOptional()
  productoId?: string;

  @IsUUID()
  @IsString()
  @IsOptional()
  pedidosId?: string;
}
