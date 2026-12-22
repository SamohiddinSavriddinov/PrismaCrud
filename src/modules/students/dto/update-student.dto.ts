import { ApiPropertyOptional } from "@nestjs/swagger";
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsPositive,
  MinLength,
  IsOptional,
} from "class-validator";

export class UpdateStudentDto {
  @ApiPropertyOptional({ example: "Samohiddin" })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  fullname?: string;

  @ApiPropertyOptional({ example: 19 })
  @IsOptional()
  @IsInt()
  @IsPositive()
  age?: number;

  @ApiPropertyOptional({ example: "Samohiddin123" })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  password?: string;
}