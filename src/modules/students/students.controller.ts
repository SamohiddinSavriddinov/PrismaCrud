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
import { StudentsService } from "./students.service.js";
import { CreateStudentDto } from "./dto/create-student.dto.js";
import { UpdateStudentDto } from "./dto/update-student.dto.js";

@Controller("students")
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  createStudent(@Body() payloud: CreateStudentDto) {
    return this.studentsService.createStudent(payloud);
  }

  @Get()
  getAllStudents() {
    return this.studentsService.getAllTeachers();
  }

  @Get(":studentId")
  getOneStudent(@Param("studentId", ParseIntPipe) studentId: number) {
    return this.studentsService.getOneStudent(studentId);
  }

  @Patch(":studentId")
  updateStudent(@Param("studentId", ParseIntPipe) studentId: number, @Body() data: UpdateStudentDto) {
    return this.studentsService.updateStudent(studentId, data);
  }

  @Delete(":studentId")
  remove(@Param("studentId", ParseIntPipe) studentId: number) {
    return this.studentsService.deleteStudnet(studentId);
  }
}
