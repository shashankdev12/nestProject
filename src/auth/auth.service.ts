import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  // validate user during login
  async validateUser(email: string, password: string) {
    // Replace with DB query
    const user = {
      id: 1,
      email: 'test@example.com',
      password: await bcrypt.hash('123456', 10),
    };

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      throw new UnauthorizedException('Invalid Credentials');
    }

    return user;
  }

  // generate JWT
  async login(user: any) {
    const payload = { sub: user.id, email: user.email };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
