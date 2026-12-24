import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { CollectionsService } from './collections.service.js';
import { verifyToken } from '../auth/jwt.util.js';
import { AddStickerDto } from './collection.dto.js';
import { Sticker } from '../albums/album.dto.js';

const TOKEN_COOKIE = 'token';

/** Extracts the authenticated user id from the httpOnly JWT cookie. */
function getUserId(req: Request): string {
  const token = req.cookies?.[TOKEN_COOKIE];
  if (!token) {
    throw new UnauthorizedException('Not authenticated');
  }

  try {
    const payload = verifyToken(token);
    return payload.sub;
  } catch {
    throw new UnauthorizedException('Not authenticated');
  }
}

@Controller('collections')
export class CollectionsController {
  constructor(private readonly collectionsService: CollectionsService) {}

  @Get('me')
  mine(@Req() req: Request): { stickers: Sticker[] } {
    const userId = getUserId(req);
    const stickers = this.collectionsService.findOwnedStickers(userId);
    return { stickers };
  }

  @Get('me/onboarding')
  onboarding(@Req() req: Request) {
    const userId = getUserId(req);
    return this.collectionsService.getOnboardingStatus(userId);
  }

  @Post('me/stickers')
  async add(
    @Req() req: Request,
    @Body() dto: AddStickerDto,
  ): Promise<{ stickers: Sticker[] }> {
    const userId = getUserId(req);
    const stickers = this.collectionsService.addSticker(userId, dto.stickerId);
    return { stickers };
  }
}
