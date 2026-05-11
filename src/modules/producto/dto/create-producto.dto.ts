import { IsEnum, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";
import { UnidadMedida } from "@prisma/client";

export class CreateProductoDto {
    @IsString()
    @IsNotEmpty()
    nombre: string;

    @IsString()
    @IsNotEmpty()
    descripcion: string;

    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    precio: number;

    @IsEnum(UnidadMedida)
    @IsNotEmpty()
    unidadMedida: UnidadMedida;

    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    dosisPorHectarea: number;

    @IsString()
    @IsNotEmpty()
    instruccionesUso: string;

    @IsString()
    @IsNotEmpty()
    marcaId: string;

    @IsString()
    @IsNotEmpty()
    categoriaId: string;

    @IsString()
    @IsNotEmpty()
    proveedorId: string;
}
