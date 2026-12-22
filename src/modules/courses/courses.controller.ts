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
import { CoursesService } from "./courses.service.js";
import { CreateCourseDto } from "./dto/create-course.dto.js";
import { UpdateCourseDto } from "./dto/update-course.dto.js";

@Controller("courses")
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  createCourse(@Body() payloud: CreateCourseDto) {
    return this.coursesService.createCourse(payloud);
  }

  @Get()
  getAllCourses() {
    return this.coursesService.getAllCourses();
  }

  @Get(":courseId")
  getOneCourse(@Param("courseId", ParseIntPipe) courseId: number) {
    return this.coursesService.getOneCourse(courseId);
  }

  @Patch(":courseId")
  updateCourse(
    @Param("courseId", ParseIntPipe) courseId: number,
    @Body() data: UpdateCourseDto,
  ) {
    return this.coursesService.updateCourse(courseId, data);
  }

  @Delete(":courseId")
  deleteCourse(@Param("courseId", ParseIntPipe) courseId: number) {
    return this.coursesService.deleteCourse(courseId);
  }
}
