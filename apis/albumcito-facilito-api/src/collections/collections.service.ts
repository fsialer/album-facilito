import { Injectable } from '@nestjs/common';
import { AlbumsService } from '../albums/albums.service.js';
import { UsersService } from '../users/users.service.js';
import { Sticker } from '../albums/album.dto.js';
import {
  StickerNotFoundException,
  StickerAlreadyOwnedException,
  UserNotFoundException,
} from '../common/exceptions/index.js';

/**
 * In-memory record of which stickers each user owns.
 * Keyed by user id, values are sets of sticker ids.
 */
const ownedStickers: Record<string, Set<number>> = {};

@Injectable()
export class CollectionsService {
  constructor(
    private readonly albumsService: AlbumsService,
    private readonly usersService: UsersService,
  ) {}

  /** Returns the stickers owned by the given user, with full sticker details. */
  findOwnedStickers(userId: string): Sticker[] {
    const stickerIds = ownedStickers[userId];
    if (!stickerIds || stickerIds.size === 0) {
      return [];
    }

    return Array.from(stickerIds)
      .map((stickerId) => this.albumsService.findSticker(stickerId))
      .filter((sticker): sticker is Sticker => sticker !== undefined);
  }

  /** Adds a sticker to the given user's collection and returns the updated collection. */
  addSticker(userId: string, stickerId: number): Sticker[] {
    const sticker = this.albumsService.findSticker(stickerId);
    if (!sticker) {
      throw new StickerNotFoundException(stickerId);
    }

    if (!ownedStickers[userId]) {
      ownedStickers[userId] = new Set();
    }

    if (ownedStickers[userId].has(stickerId)) {
      throw new StickerAlreadyOwnedException(stickerId);
    }

    const isFirstSticker = ownedStickers[userId].size === 0;
    ownedStickers[userId].add(stickerId);

    // Event: capture the time from account creation to the first sticker added.
    if (isFirstSticker) {
      const user = this.usersService.findById(userId);
      if (user) {
        user.onboardingCompletedAt = Date.now();
      }
    }

    return this.findOwnedStickers(userId);
  }

  /** Returns onboarding status and the creation→first-sticker timing for a user. */
  getOnboardingStatus(userId: string) {
    const user = this.usersService.findById(userId);
    if (!user) {
      throw new UserNotFoundException(userId);
    }

    const durationMs =
      user.onboardingCompletedAt && user.createdAt
        ? user.onboardingCompletedAt - user.createdAt
        : null;

    return {
      onboarding: user.onboarding,
      createdAt: user.createdAt,
      onboardingCompletedAt: user.onboardingCompletedAt,
      durationMs,
    };
  }
}
