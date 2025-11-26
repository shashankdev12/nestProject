import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

@Controller('auth')
export class AuthController {
//   constructor(private authService: AuthService,
//               private userService: UsersService,
//   ) {}

//   @Post('signup')
//   async signup(@Body() body: any) {
//     return this.userService.createUser(body.email, body.password);
//   }

//   @Post('login')
//   async login(@Body() body: any) {
//     const user = await this.authService.validateUser(
//       body.email,
//       body.password,
//     );
//     return this.authService.login(user);
//   }
}
