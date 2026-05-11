import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateCategoriaDto {
  @IsString()  
  nombre!: string;

  @IsString()
  descripcion!: string;

  @IsString()
  productos!: string[];

  @IsOptional()
  @IsBoolean()
  disponible!: boolean;
}
