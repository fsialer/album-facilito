import {
  Controller,
  Post,
  Body,
  Get,
  Request,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { Response } from 'express';
import type { AuthenticatedRequest } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { CreateUserDto, LoginDto } from '../users/user.dto.js';
import { TOKEN_COOKIE, COOKIE_OPTIONS, COOKIE_MAX_AGE } from '../common/cookie.constant.js';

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
      ...COOKIE_OPTIONS,
    });
    return { ok: true };
  }

  @Get('me')
  async me(@Request() req: AuthenticatedRequest) {
    const token = req.cookies?.[TOKEN_COOKIE];
    if (!token) {
      throw new UnauthorizedException('Not authenticated');
    }

    try {
      return await this.authService.me(token);
    } catch {
      throw new UnauthorizedException('Not authenticated');
    }
  }
}

function setAuthCookie(res: Response, token: string): void {
  res.cookie(TOKEN_COOKIE, token, {
    ...COOKIE_OPTIONS,
    maxAge: COOKIE_MAX_AGE,
  });
}
