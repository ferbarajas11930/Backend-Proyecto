import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateSucursalesDto {

    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(50)
    nombre: string;

    @IsNotEmpty()
    @MinLength(5)
    @MaxLength(100)
    direccion: string;

    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(100)
    telefono: string;

    @IsString()
    @MaxLength(50)
    municipio: string;

    @IsString()
    @MaxLength(15)
    estado: string;

    @IsString()
    @MaxLength(5)
    cp: string;

    @IsNotEmpty()
    @MinLength(1)
    @MaxLength(255)
    horario: string;

    @IsNotEmpty()
    @MinLength(5)
    @MaxLength(50)
    ciudad: string;

}
