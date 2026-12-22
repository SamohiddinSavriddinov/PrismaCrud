import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateStudentDto } from "./dto/create-student.dto.js";
import { UpdateStudentDto } from "./dto/update-student.dto.js";
import { PrismaService } from "../../core/database/prisma.service.js";

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  async createStudent(payloud: CreateStudentDto) {
    await this.prisma.students.create({
      data: payloud,
    });

    return {
      success: true,
      message: "Student created",
    };
  }

  async getAllTeachers() {
    let students = await this.prisma.students.findMany({
      select: {
        id: true,
        fullname: true,
        age: true,
      },
    });

    return {
      success: true,
      message: students,
    };
  }

  async getOneStudent(studentId: number) {
    let existStudnet = await this.prisma.students.findUnique({
      where: { id: studentId },
    });

    if (!existStudnet) {
      throw new NotFoundException("Student not found");
    }
    let student = await this.prisma.students.findFirst({
      where: {
        id: studentId,
      },
      select: {
        id: true,
        fullname: true,
        age: true,
      },
    });

    return {
      success: true,
      message: student,
    };
  }

  async updateStudent(studentId: number, data: UpdateStudentDto){
    await this.prisma.students.update({
      where: {id : studentId},
      data: data
    })
    return {
      success: true,
      message: 'Student updated'
    }
  }

  async deleteStudnet(studentId: number) {
    await this.prisma.students.delete({
      where: { id : studentId}
    })

    return {
      success: true,
      message: 'Student deleted'
    }
  }
}
