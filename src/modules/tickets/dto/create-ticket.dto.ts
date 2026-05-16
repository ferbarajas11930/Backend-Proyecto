import { IsEnum, IsNumber, IsOptional, IsUUID } from 'class-validator';
import { FormaPago } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTicketDto {
  @IsUUID()
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  pedidoId!: string;


  @IsEnum(FormaPago)
  @ApiProperty({ enum: FormaPago, example: FormaPago.EFECTIVO })
  formaPago!: FormaPago;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ example: 10 })
  descuento?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ example: 10 })
  tarifaEnvio?: number;
}