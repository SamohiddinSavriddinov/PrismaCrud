import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "./core/database/prisma.module.js";
import { UsersModule } from './modules/users/users.module.js';
import { TeachersModule } from './modules/teachers/teachers.module.js';
import { StudentsModule } from './modules/students/students.module.js';
import { CoursesModule } from './modules/courses/courses.module.js';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    UsersModule,
    TeachersModule,
    StudentsModule,
    CoursesModule,
  ],
})
export class AppModule {}
