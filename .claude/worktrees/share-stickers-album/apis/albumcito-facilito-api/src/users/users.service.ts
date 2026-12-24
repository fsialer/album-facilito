import { Injectable, ConflictException } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { User, CreateUserDto } from './user.dto.js';

const SALT_ROUNDS = 10;

let users: User[] = [];
let nextId = 1;

@Injectable()
export class UsersService {
  findByEmail(email: string): User | undefined {
    return users.find((user) => user.email === email);
  }

  findById(id: string): User | undefined {
    return users.find((user) => user.id === id);
  }

  async create(dto: CreateUserDto): Promise<User> {
    if (this.findByEmail(dto.email)) {
      throw new ConflictException(`User with email ${dto.email} already exists`);
    }

    const passwordHash = bcrypt.hashSync(dto.password, SALT_ROUNDS);

    const user: User = {
      id: String(nextId++),
      email: dto.email,
      name: dto.name,
      passwordHash,
      onboarding: false,
      createdAt: Date.now(),
      onboardingCompletedAt: null,
    };

    users.push(user);
    return user;
  }

  async validatePassword(email: string, password: string): Promise<User | null> {
    const user = this.findByEmail(email);
    if (!user) {
      return null;
    }

    const match = bcrypt.compareSync(password, user.passwordHash);
    if (!match) {
      return null;
    }

    return user;
  }
}
