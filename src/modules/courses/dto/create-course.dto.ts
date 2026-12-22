import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt, IsPositive, MinLength } from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({ example: 'Node.js Backend' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @ApiProperty({ example: 1500000 })
  @IsInt()
  @IsPositive()
  price: number;

  @ApiProperty({ example: 'Beginner' })
  @IsString()
  @IsNotEmpty()
  level: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsPositive()
  teacherId: number;
}