import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsEnum, IsNotEmpty, IsOptional, IsUUID, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { EstadoPedido } from '@prisma/client';
import { CreateDetallePedidoDto } from '../../detalle-pedido/dto/create-detalle-pedido.dto';

export class CreatePedidoDto {
  @ApiProperty({ description: 'ID del cliente' })
  @IsUUID()
  @IsNotEmpty()
  clienteId!: string;

  @ApiProperty({ description: 'ID de la sucursal principal' })
  @IsUUID()
  @IsNotEmpty()
  sucursalId!: string;

  @ApiProperty({ enum: EstadoPedido, default: EstadoPedido.PENDIENTE })
  @IsEnum(EstadoPedido)
  @IsOptional()
  estado?: EstadoPedido;

  @ApiProperty({ type: [CreateDetallePedidoDto], description: 'Lista de productos' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDetallePedidoDto)
  detalles!: CreateDetallePedidoDto[];
}