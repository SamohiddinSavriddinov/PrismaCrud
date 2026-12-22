import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsPositive,
  MinLength,
  IsOptional,
} from 'class-validator';

export class UpdateCourseDto {
  @ApiPropertyOptional({ example: 'Node.js Backend' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name?: string;

  @ApiPropertyOptional({ example: 1500000 })
  @IsOptional()
  @IsInt()
  @IsPositive()
  price?: number;

  @ApiPropertyOptional({ example: 'Beginner' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  level?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @IsPositive()
  teacherId?: number;
}