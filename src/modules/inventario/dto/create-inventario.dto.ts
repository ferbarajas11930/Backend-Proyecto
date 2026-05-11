import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsInt, IsNumber, IsString, IsUUID, Min } from "class-validator";

export class CreateInventarioDto {
  @IsUUID()
  @IsString()

  productoId?: string;



  @IsInt()
  @Min(0, { message: 'El stock no puede ser 0' })
  cantidad?: number;

}
