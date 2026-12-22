import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from "@nestjs/common";
import { TeachersService } from "./teachers.service.js";
import { CreateTeacherDto } from "./dto/create-teacher.dto.js";
import { UpdateTeacherDto } from "./dto/update-teacher.dto.js";

@Controller("teachers")
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Post()
  createTeacher(@Body() payloud: CreateTeacherDto) {
    return this.teachersService.createTeacher(payloud);
  }

  @Get()
  getAllTeachers() {
    return this.teachersService.getAllTeachers();
  }

  @Get(":teacherId")
  getOneTeacher(@Param("teacherId", ParseIntPipe) teacherId: number) {
    return this.teachersService.getOneTeacher(teacherId);
  }

  @Patch(":teacherId")
  updateTeacher(
    @Param("teacherId", ParseIntPipe) teacherId: number,
    @Body() data: UpdateTeacherDto,
  ) {
    return this.teachersService.updateTeacher(teacherId, data);
  }

  @Delete(":teacherId")
  remove(@Param("teacherId", ParseIntPipe) teacherId: number) {
    return this.teachersService.deleteUser(teacherId);
  }
}
