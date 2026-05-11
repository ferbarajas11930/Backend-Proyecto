import { IsBoolean, IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateProveedorDto {
  @IsString()
  nombre!: string;

  
  @IsOptional()
  @IsBoolean()
  disponible?: boolean;
}