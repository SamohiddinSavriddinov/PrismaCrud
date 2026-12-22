import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../core/database/prisma.service.js";
import { CreateUserDto } from "./dto/users.create.dto.js";
import { UpdateUserDto } from "./dto/users.update.dto.js";

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async createUser(payloud: CreateUserDto) {
    await this.prisma.user.create({
      data: payloud,
    });

    return {
      success: true,
      message: "User created",
    };
  }

  async getAllUsers() {
    let users = await this.prisma.user.findMany({
      select: {
        id: true,
        fullname: true,
        age: true,
      },
    });

    return {
      success: true,
      data: users,
    };
  }

  async getOneUSer(userId: number) {
    let existUser = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!existUser) {
      throw new NotFoundException("User not found");
    }
    let user = await this.prisma.user.findFirst({
      where: {
        id: userId,
      },
      select: {
        id: true,
        fullname: true,
        age: true,
      },
    });

    return {
      success: true,
      data: user,
    };
  }

  async updateUser(userId: number, data: UpdateUserDto) {
    await this.prisma.user.update({
      where: { id: userId },
      data: data,
    });
    return {
      success: true,
      message: "User updated",
    };
  }

  async deleteUser(id: number) {
    await this.prisma.user.delete({
      where: { id },
    });

    return {
      success: true,
      message: "User deleted",
    };
  }
}
