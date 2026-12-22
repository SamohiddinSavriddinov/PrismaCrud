import { ApiProperty } from "@nestjs/swagger";
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsPositive,
  MinLength,
} from "class-validator";

export class CreateUserDto {
  @ApiProperty({ example: "Samohiddin" })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  fullname!: string;

  @ApiProperty({ example: 19 })
  @IsInt()
  @IsPositive()
  age!: number;

  @ApiProperty({ example: "Samohiddin123" })
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  password!: string;
}