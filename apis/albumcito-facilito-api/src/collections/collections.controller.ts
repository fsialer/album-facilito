import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';
import { UserId } from '../common/user-id.decorator.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CollectionsService } from './collections.service.js';
import { AddStickerDto } from './collection.dto.js';
import { Sticker } from '../albums/album.dto.js';

@Controller('collections')
@UseGuards(AuthGuard)
export class CollectionsController {
  constructor(private readonly collectionsService: CollectionsService) {}

  @Get('me')
  mine(@UserId() userId: string): { stickers: Sticker[] } {
    const stickers = this.collectionsService.findOwnedStickers(userId);
    return { stickers };
  }

  @Get('me/onboarding')
  onboarding(@UserId() userId: string) {
    return this.collectionsService.getOnboardingStatus(userId);
  }

  @Post('me/stickers')
  async add(
    @UserId() userId: string,
    @Body() dto: AddStickerDto,
  ): Promise<{ stickers: Sticker[] }> {
    const stickers = await this.collectionsService.addSticker(userId, dto.stickerId);
    return { stickers };
  }
}
