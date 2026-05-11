import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { FormaPago } from '@prisma/client';

export class CreateTicketDto {
  @IsUUID()
  @IsNotEmpty()
  pedidoId: string; // Es mejor que sea obligatorio

  @IsString()
  @IsNotEmpty()
  cliente: string; // Nuevo campo requerido por tu schema

  @IsEnum(FormaPago)
  @IsNotEmpty()
  formaPago: FormaPago; // Nuevo campo requerido por tu schema (EFECTIVO, TARJETA, etc.)

  @IsOptional()
  @IsNumber()
  descuento?: number;

  @IsOptional()
  @IsNumber()
  tarifaEnvio?: number;
}
