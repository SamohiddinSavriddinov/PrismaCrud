import { ApiProperty } from "@nestjs/swagger";
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsPositive,
  MinLength,
} from "class-validator";

export class CreateStudentDto {
  @ApiProperty({ example: "Samohiddin" })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  fullname!: string;

  @ApiProperty({ example: 25 })
  @IsInt()
  @IsPositive()
  age!: number;

  @ApiProperty({ example: "Teacher123" })
  @IsString()
  @IsNotEmpty()
  @MinLength(4)
  password!: string;
}