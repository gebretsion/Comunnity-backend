import { Injectable, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(data: any) {
    console.log('Register attempt:', data);
    const exists = await this.usersService.findByEmail(data.email);
    if (exists) {
      console.log('Email already exists');
      throw new BadRequestException('Email already exists');
    }

    data.password = await bcrypt.hash(data.password, 10);
    const newUser = await this.usersService.create(data);
    console.log('User registered successfully:', newUser);
    return newUser;
  }

  async login(data: LoginDto) {
    console.log('Login attempt:', data.email);
    const user = await this.usersService.findByEmail(data.email);
    if (!user) {
      console.log('User not found');
      throw new BadRequestException('Invalid credentials');
    }

    const ok = await bcrypt.compare(data.password, user.password);
    if (!ok) {
      console.log('Invalid password');
      throw new BadRequestException('Invalid credentials');
    }

    const token = this.jwtService.sign({
      id: user._id,
      role: user.role,
    });

    return { 
      access_token: token, 
      role: user.role, 
      userId: user._id 
    };
  }
}
