import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { FormaPago } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTicketDto {
  @IsUUID()
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000'
  })
  pedidoId: string; // Es mejor que sea obligatorio

  @IsString()
  @ApiProperty({
    example: 'Juan'
  })
  cliente: string; // Nuevo campo requerido por tu schema

  @IsEnum(FormaPago)
  @ApiProperty({
    enum: FormaPago,
    example: FormaPago.EFECTIVO
  })
  formaPago: FormaPago; // Nuevo campo requerido por tu schema (EFECTIVO, TARJETA, etc.)

  @IsOptional()
  @IsNumber()
  @ApiProperty({
    example: 10
  })
  descuento?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({
    example: 10
  })
  tarifaEnvio?: number;
}
