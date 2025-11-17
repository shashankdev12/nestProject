import { Controller,Get, Post, Body } from '@nestjs/common';
import { UserService } from './user.service';
import { LoginDto } from './dto/login.dto';

@Controller('user')
export class UserController {

    constructor(private readonly userService: UserService) {}


  @Post('login')
    login(@Body() loginDto: LoginDto) {
    return this.userService.login(loginDto);
  }


  @Post('create')
    createUser(@Body() body: any) {
    return this.userService.login(body);
  }


  // @Post('register')
  // async register(@Body() body: any) {
  //   return this.userService.register(body);
  // }

  @Get("usersData")
  async findAll() {
    return this.userService.findAll();
  }

}
