export class CreateProveedorDto {
  // Pendiente de revisión
  @IsString()
  nombreProveedor: string;

  @IsString()
  producto: string[];

  @IsBoolean()
  @IsOptional()
  disponible?: boolean = true;
}
