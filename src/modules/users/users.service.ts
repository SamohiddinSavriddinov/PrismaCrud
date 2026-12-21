import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../core/database/prisma.service.js";

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async createUser(payloud: any) {
    await this.prisma.user.create({
      data : payloud,
    });

    return {
        success : true,
        message : 'User created'
    }
  }
}
