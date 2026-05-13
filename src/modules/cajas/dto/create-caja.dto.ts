import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { FormaPago } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCajaDto {
  @IsUUID()
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000'
  })
  ticketId!: string;

  @IsEnum(FormaPago)
  @ApiProperty({
    enum: FormaPago,
    example: FormaPago.EFECTIVO
  })
  formaPago!: FormaPago;

  @IsOptional()
  @ApiProperty({
    example: '123456789'
  })
  referenciaPago?: string;
}
