import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { signToken, verifyToken } from './jwt.util.js';
import { CreateUserDto, LoginDto } from '../users/user.dto.js';
import { InvalidCredentialsException, UserNotFoundException } from '../common/exceptions/index.js';

interface AuthTokens {
  token: string;
  user: { id: string; email: string; name: string };
}

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async signup(dto: CreateUserDto): Promise<AuthTokens> {
    const user = await this.usersService.create(dto);
    const token = signToken({
      sub: user.id,
      email: user.email,
      name: user.name,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }

  async login(dto: LoginDto): Promise<AuthTokens> {
    const user = await this.usersService.validatePassword(dto.email, dto.password);
    if (!user) {
      throw new InvalidCredentialsException();
    }

    const token = signToken({
      sub: user.id,
      email: user.email,
      name: user.name,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }

  logout(): { ok: boolean } {
    return { ok: true };
  }

  async me(token: string): Promise<{ id: string; email: string; name: string }> {
    const payload = verifyToken(token);
    const user = this.usersService.findById(payload.sub);
    if (!user) {
      throw new UserNotFoundException(payload.sub);
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
    };
  }
}
