import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateMarcaDto {
  @ApiProperty({ example: 'Bayer' })
  @IsString()
  nombre!: string;
}