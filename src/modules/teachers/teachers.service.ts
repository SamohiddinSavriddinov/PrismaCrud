import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateTeacherDto } from "./dto/create-teacher.dto.js";
import { UpdateTeacherDto } from "./dto/update-teacher.dto.js";
import { PrismaService } from "../../core/database/prisma.service.js";

@Injectable()
export class TeachersService {
  constructor(private prisma: PrismaService) {}

  async createTeacher(payloud: CreateTeacherDto) {
    await this.prisma.teacher.create({
      data: payloud,
    });

    return {
      success: true,
      message: "Teacher created",
    };
  }

  async getAllTeachers() {
    let teachers = await this.prisma.teacher.findMany({
      select: {
        id: true,
        fullname: true,
        age: true,
      },
    });

    return {
      success: true,
      data: teachers,
    };
  }

  async getOneTeacher(teacherId: number) {
    let existTeacher = await this.prisma.teacher.findUnique({
      where: {
        id: teacherId,
      },
    });

    if (!existTeacher) {
      throw new NotFoundException("Teacher not found");
    }
    let teacher = await this.prisma.teacher.findFirst({
      where: {
        id: teacherId,
      },
      select: {
        id: true,
        fullname: true,
        age: true,
      },
    });

    return {
      success: true,
      data: teacher,
    };
  }

  async deleteUser(teacherId: number) {
    await this.prisma.teacher.delete({
      where: { id: teacherId },
    });

    return {
      success: true,
      message: "User deleted",
    };
  }

  async updateTeacher(teacherId: number, data: UpdateTeacherDto) {
    await this.prisma.teacher.update({
      where: { id: teacherId },
      data: data,
    });
    return {
      success: true,
      message: "Teacher updated",
    };
  }


}
