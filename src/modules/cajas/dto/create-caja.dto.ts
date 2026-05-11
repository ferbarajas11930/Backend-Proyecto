import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { FormaPago } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCajaDto {
  @IsUUID()
  ticketId!: string;

  @IsEnum(FormaPago)
  formaPago!: FormaPago;

  @IsOptional()
  referenciaPago!: string;
}
