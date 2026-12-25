import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBody,
  ApiCookieAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserId } from '../common/user-id.decorator.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CollectionsService } from './collections.service.js';
import { AddStickerDto } from './collection.dto.js';
import { Sticker } from '../albums/album.dto.js';

const STICKER_LIST_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    stickers: {
      type: 'array',
      items: { '$ref': '#/components/schemas/Sticker' },
    },
  },
  required: ['stickers'],
};

const ONBOARDING_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    onboarding: { type: 'boolean', example: false },
    createdAt: { type: 'number', example: 1735089600000 },
    onboardingCompletedAt: { type: 'number', nullable: true, example: 1735093200000 },
    durationMs: { type: 'number', nullable: true, example: 3600000 },
  },
  required: ['onboarding', 'createdAt', 'onboardingCompletedAt', 'durationMs'],
};

@ApiTags('collections')
@ApiCookieAuth('token')
@UseGuards(AuthGuard)
@Controller('collections')
export class CollectionsController {
  constructor(private readonly collectionsService: CollectionsService) {}

  @Get('me')
  @ApiOperation({
    summary: 'Get the authenticated user\'s collection',
    description: 'Returns the list of stickers owned by the current user.',
  })
  @ApiResponse({
    status: 200,
    description: 'The user\'s owned stickers',
    schema: STICKER_LIST_RESPONSE_SCHEMA,
  })
  @ApiResponse({ status: 401, description: 'Not authenticated' })
  mine(@UserId() userId: string): { stickers: Sticker[] } {
    const stickers = this.collectionsService.findOwnedStickers(userId);
    return { stickers };
  }

  @Get('me/onboarding')
  @ApiOperation({
    summary: 'Get onboarding status',
    description: 'Returns onboarding state and the creation-to-first-sticker timing for the current user.',
  })
  @ApiResponse({
    status: 200,
    description: 'Onboarding status',
    schema: ONBOARDING_RESPONSE_SCHEMA,
  })
  @ApiResponse({ status: 401, description: 'Not authenticated' })
  @ApiResponse({ status: 404, description: 'User not found' })
  onboarding(@UserId() userId: string) {
    return this.collectionsService.getOnboardingStatus(userId);
  }

  @Post('me/stickers')
  @ApiOperation({
    summary: 'Add a sticker to the collection',
    description: 'Adds a sticker to the current user\'s collection and returns the updated collection. On the first sticker, onboarding is marked as completed.',
  })
  @ApiBody({ type: AddStickerDto, description: 'Sticker to add', required: true })
  @ApiResponse({
    status: 200,
    description: 'Updated collection',
    schema: STICKER_LIST_RESPONSE_SCHEMA,
  })
  @ApiResponse({ status: 400, description: 'Validation failed' })
  @ApiResponse({ status: 401, description: 'Not authenticated' })
  @ApiResponse({ status: 404, description: 'Sticker not found' })
  @ApiResponse({ status: 409, description: 'Sticker already in the collection' })
  async add(
    @UserId() userId: string,
    @Body() dto: AddStickerDto,
  ): Promise<{ stickers: Sticker[] }> {
    const stickers = await this.collectionsService.addSticker(userId, dto.stickerId);
    return { stickers };
  }
}
