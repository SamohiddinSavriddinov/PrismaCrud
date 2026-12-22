import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCourseDto } from "./dto/create-course.dto.js";
import { UpdateCourseDto } from "./dto/update-course.dto.js";
import { PrismaService } from "../../core/database/prisma.service.js";

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async createCourse(payload: CreateCourseDto) {
    await this.prisma.course.create({
      data: payload,
    });

    return {
      success: true,
      message: "Course added",
    };
  }

  async getAllCourses() {
    let courses = await this.prisma.course.findMany();

    return {
      success: true,
      data: courses,
    };
  }

  async getOneCourse(courseId: number) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course) {
      throw new NotFoundException("Course not found");
    }

    return {
      success: true,
      data: course,
    };
  }

  async updateCourse(courseId: number, data: UpdateCourseDto) {
    await this.prisma.course.update({
      where: { id: courseId },
      data: data,
    });

    return {
      success: true,
      message: "Course updated",
    };
  }

  async deleteCourse(courseId: number) {
    await this.prisma.course.delete({
      where: { id: courseId },
    });

    return {
      success: true,
      message: "Course deleted",
    };
  }
}
