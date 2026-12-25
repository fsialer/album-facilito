import {
  Controller,
  Post,
  Body,
  Get,
  Request,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import {
  ApiBody,
  ApiCookieAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Response } from 'express';
import type { AuthenticatedRequest } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { CreateUserDto, LoginDto, User } from '../users/user.dto.js';
import { TOKEN_COOKIE, COOKIE_OPTIONS, COOKIE_MAX_AGE } from '../common/cookie.constant.js';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @ApiOperation({
    summary: 'Create a user account',
    description: 'Registers a new user and sets the httpOnly auth cookie. Successful responses are wrapped in the standard { data, timestamp } envelope.',
  })
  @ApiBody({ type: CreateUserDto, description: 'User registration payload', required: true })
  @ApiResponse({ status: 201, description: 'User created', type: User })
  @ApiResponse({ status: 400, description: 'Validation failed' })
  @ApiResponse({ status: 409, description: 'User with this email already exists' })
  async signup(@Body() dto: CreateUserDto, @Res({ passthrough: true }) res: Response) {
    const { token, user } = await this.authService.signup(dto);
    setAuthCookie(res, token);
    return { user };
  }

  @Post('login')
  @ApiOperation({
    summary: 'Log in',
    description: 'Authenticates a user and sets the httpOnly auth cookie.',
  })
  @ApiBody({ type: LoginDto, description: 'Login credentials', required: true })
  @ApiResponse({ status: 200, description: 'Logged in', type: User })
  @ApiResponse({ status: 400, description: 'Validation failed' })
  @ApiResponse({ status: 401, description: 'Invalid email or password' })
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
    const { token, user } = await this.authService.login(dto);
    setAuthCookie(res, token);
    return { user };
  }

  @Post('logout')
  @ApiOperation({
    summary: 'Log out',
    description: 'Clears the httpOnly auth cookie.',
  })
  @ApiCookieAuth('token')
  @ApiResponse({ status: 200, description: 'Logged out', schema: { type: 'object', properties: { ok: { type: 'boolean', example: true } }, required: ['ok'] } })
  @ApiResponse({ status: 401, description: 'Not authenticated' })
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(TOKEN_COOKIE, {
      ...COOKIE_OPTIONS,
    });
    return { ok: true };
  }

  @Get('me')
  @ApiOperation({
    summary: 'Get the authenticated user',
    description: 'Returns the profile of the user identified by the httpOnly auth cookie.',
  })
  @ApiCookieAuth('token')
  @ApiResponse({ status: 200, description: 'The authenticated user', type: User })
  @ApiResponse({ status: 401, description: 'Not authenticated' })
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
