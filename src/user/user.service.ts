import { Body, Injectable } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private authService: AuthService
  ) {}

    private readonly mockUser = {
    username: 'admin',
    password: '123456', // In production, use hashed passwords!
  };

  async login(body:any): Promise<any> {


    //const user = await this.authService.validateUser(body.email, body.password);
    //const { username, password } = {username: 'admin',password: 'admin123'};
    console.log(body)

    if (body.username === this.mockUser.username && body.password === this.mockUser.password) 
    {
      const user = await this.authService.validateUser(body.email, body.password);
      // return JWT token
      const accessToken = await  this.authService.login(user);
      return { message: 'Login successful', token: accessToken };
    } else {
      return { message: 'Invalid credentials' };
    }
  }

  // async register(userData: any): Promise<User> {
  //   const newUser = this.userRepository.create(userData);
  //   return this.userRepository.save(newUser);
  // }

  // Get all users
  async findAll(): Promise<User[]> {
    const users = await this.userRepository.find();
    console.log('Fetched users from DB:', users);
    return users;
  }

   async createUser(username: string, password: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.userRepository.create({ username, password: hashedPassword });
    return this.userRepository.save(user);
  }

}
