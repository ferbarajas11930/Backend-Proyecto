import { IsBoolean, IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateProveedoresDto {
  @IsString()
  nombre!: string;

  
  @IsOptional()
  @IsBoolean()
  disponible?: boolean;
}