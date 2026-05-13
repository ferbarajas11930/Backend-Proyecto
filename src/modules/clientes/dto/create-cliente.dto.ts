import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class CreateClienteDto {

   @IsString()
   @IsNotEmpty()
   @ApiProperty({
      example: 'Juan'
   })
   nombre!: string; 

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
      example: '123456789'
   })
    telefono!: string;

    @IsEmail()
    @IsNotEmpty()
       @ApiProperty({
      example: 'juan458@gmail.com'
   })
    email!: string;

}
