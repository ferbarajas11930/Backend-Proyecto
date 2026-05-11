import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateCategoriaDto {
  @IsString()  
  nombre!: string;

  @IsString()
  descripcion!: string;

  @IsOptional()
  @IsBoolean()
  disponible!: boolean;
}
