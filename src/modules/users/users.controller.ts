import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { CreateUserDto } from "./dto/users.create.dto.js";
import { UpdateUserDto } from "./dto/users.update.dto.js";

@Controller("users")
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Post()
  createUser(@Body() payloud: CreateUserDto) {
    return this.userService.createUser(payloud);
  }

  @Get()
  getAllUsers() {
    return this.userService.getAllUsers();
  }

  @Get(":userId")
  getOneUser(@Param("userId", ParseIntPipe) userId: number) {
    return this.userService.getOneUSer(userId);
  }

  @Patch(":userId")
  updateUser(
    @Param("userId", ParseIntPipe) userId: number,
    @Body() data: UpdateUserDto,
  ) {
    return this.userService.updateUser(userId, data);
  }

  @Delete(":userId")
  deleteUser(@Param("userId", ParseIntPipe) userId: number) {
    return this.userService.deleteUser(userId);
  }
}
