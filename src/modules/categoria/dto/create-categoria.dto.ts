export class CreateCategoriaDto {
  @IsString()
  nombreCategoria: string;

  @IsString()
  descripcion: string;

  @IsString()
  producto: string[];

  @IsBoolean()
  disponible?: boolean;
}
