export class CreateInventarioDto {
  @IsUUID()
  @IsString()
  productoId?: string;

  @IsUUID()
  @IsString()
  sucursalId?: string;

  @IsNumber()
  @Min(0, { message: 'El stock no puede ser 0' })
  stock: number;

  @IsNumber()
  @Min(0, { message: 'El precio no puede ser 0' })
  precio: number;
}
