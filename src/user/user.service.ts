import { Injectable } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

    private readonly mockUser = {
    username: 'admin',
    password: 'admin123', // In production, use hashed passwords!
  };

  login(loginDto: LoginDto): any {
    const { username, password } = loginDto;
    if (username === this.mockUser.username && password === this.mockUser.password) {
      return { message: 'Login successful', token: 'fake-jwt-token' };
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
