import {
  Controller,
  Post,
  Body,
  Get,
  Req,
  Res,
  NotFoundException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import { CreateUserDto, LoginDto } from '../users/user.dto.js';

const TOKEN_COOKIE = 'token';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signup(@Body() dto: CreateUserDto, @Res({ passthrough: true }) res: Response) {
    const { token, user } = await this.authService.signup(dto);
    setAuthCookie(res, token);
    return { user };
  }

  @Post('login')
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
    const { token, user } = await this.authService.login(dto);
    setAuthCookie(res, token);
    return { user };
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(TOKEN_COOKIE, {
      httpOnly: true,
      sameSite: 'lax',
      domain: 'localhost',
    });
    return { ok: true };
  }

  @Get('me')
  async me(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const token = req.cookies?.[TOKEN_COOKIE];
    if (!token) {
      res.status(401);
      throw new NotFoundException('Not authenticated');
    }

    try {
      return await this.authService.me(token);
    } catch {
      res.status(401);
      throw new NotFoundException('Not authenticated');
    }
  }
}

function setAuthCookie(res: Response, token: string): void {
  res.cookie(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    domain: 'localhost',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
}
