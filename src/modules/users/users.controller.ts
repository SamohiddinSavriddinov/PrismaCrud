import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { CreateUserDto } from "./dto/users.create.dto.js";

@Controller("users")
export class UsersController {
  constructor(private readonly userService: UsersService) {}


  @Post()
  createUser(@Body() payloud : CreateUserDto) {
    return this.userService.createUser(payloud)
  }

  @Get()
  getAllUsers(){
    return this.userService.getAllUsers()
  }


  @Get(':userId')
  getOneUser(@Param('userId', ParseIntPipe) userId : number){
     return this.userService.getOneUSer(userId)
  }


  @Delete(':userId')
  deleteUser(@Param('userId', ParseIntPipe) userId : number){
    return this.userService.deleteUser(userId)
  }

}
