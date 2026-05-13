import { IsString } from "class-validator";

export class CreateInfoBodegaDto {

    @IsString()
    
    nombre!: string;

    @IsString()
    telefono!: string;

    @IsString()
    dueno!: string;

    @IsString()
    correo!: string;

    @IsString()
    logo!: string;


}
