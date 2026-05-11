import { EstadoPedido } from "@prisma/client";
import { IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreatePedidoDto {
    @IsString()
    @IsNotEmpty()
    clienteId: string;

    @IsString()
    @IsNotEmpty()
    sucursalId: string;

    @IsEnum(EstadoPedido)
    @IsNotEmpty()
    estado: EstadoPedido;

    @IsBoolean()
    @IsNotEmpty()
    disponible: boolean;
}
