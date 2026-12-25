import { describe, expect, it, beforeEach } from 'vitest';
import { CollectionsService } from './collections.service.js';
import { AlbumsService } from '../albums/albums.service.js';
import { UsersService } from '../users/users.service.js';
import {
  StickerNotFoundException,
  StickerAlreadyOwnedException,
  UserNotFoundException,
} from '../common/exceptions/index.js';

describe('CollectionsService', () => {
  let albumsService: AlbumsService;
  let usersService: UsersService;
  let collectionsService: CollectionsService;
  let userId: string;
  let userCounter = 0;

  beforeEach(async () => {
    albumsService = new AlbumsService();
    usersService = new UsersService();
    collectionsService = new CollectionsService(albumsService, usersService);

    // Use a unique user per test to avoid colliding with the module-level
    // `ownedStickers` / `users` singletons shared across test files.
    userCounter += 1;
    const user = await usersService.create({
      email: `cody-${userCounter}-${Date.now()}@test.com`,
      name: 'Cody',
      password: 'secret123',
    });
    userId = user.id;
  });

  describe('findOwnedStickers', () => {
    it('returns an empty array for a user with no stickers', () => {
      const stickers = collectionsService.findOwnedStickers(userId);
      expect(stickers).toEqual([]);
    });

    it('returns the stickers owned by the user after adding one', async () => {
      await collectionsService.addSticker(userId, 1);
      const stickers = collectionsService.findOwnedStickers(userId);
      expect(stickers).toHaveLength(1);
      expect(stickers[0].id).toBe(1);
    });
  });

  describe('addSticker', () => {
    it('adds a sticker to an empty collection and returns it', async () => {
      const stickers = await collectionsService.addSticker(userId, 1);
      expect(stickers).toHaveLength(1);
      expect(stickers[0].id).toBe(1);
      expect(stickers[0].albumId).toBe(1);
    });

    it('adds multiple distinct stickers to the collection', async () => {
      await collectionsService.addSticker(userId, 1);
      await collectionsService.addSticker(userId, 2);
      const stickers = collectionsService.findOwnedStickers(userId);
      expect(stickers).toHaveLength(2);
      expect(stickers.map((s) => s.id).sort()).toEqual([1, 2]);
    });

    it('throws StickerNotFoundException for a non-existent sticker', () => {
      expect(() => collectionsService.addSticker(userId, 999)).toThrow(
        StickerNotFoundException,
      );
    });

    it('throws StickerAlreadyOwnedException when the sticker is already owned', () => {
      collectionsService.addSticker(userId, 1);
      expect(() => collectionsService.addSticker(userId, 1)).toThrow(
        StickerAlreadyOwnedException,
      );
    });
  });

  describe('onboarding', () => {
    it('sets onboardingCompletedAt when the first sticker is added', async () => {
      const userBefore = usersService.findById(userId);
      expect(userBefore?.onboardingCompletedAt).toBeNull();

      await collectionsService.addSticker(userId, 1);

      const userAfter = usersService.findById(userId);
      expect(userAfter?.onboardingCompletedAt).not.toBeNull();
      expect(typeof userAfter?.onboardingCompletedAt).toBe('number');
    });

    it('does not update onboardingCompletedAt on subsequent stickers', async () => {
      await collectionsService.addSticker(userId, 1);
      const firstCompletedAt = usersService.findById(userId)?.onboardingCompletedAt;

      await collectionsService.addSticker(userId, 2);
      const secondCompletedAt = usersService.findById(userId)?.onboardingCompletedAt;

      expect(secondCompletedAt).toBe(firstCompletedAt);
    });
  });

  describe('getOnboardingStatus', () => {
    it('returns onboarding status for an existing user', async () => {
      await collectionsService.addSticker(userId, 1);

      const status = collectionsService.getOnboardingStatus(userId);
      expect(status.onboarding).toBe(false);
      expect(status.createdAt).toBeDefined();
      expect(status.onboardingCompletedAt).not.toBeNull();
      expect(status.durationMs).toBeGreaterThanOrEqual(0);
    });

    it('returns null durationMs when onboarding is not completed', () => {
      const status = collectionsService.getOnboardingStatus(userId);
      expect(status.onboardingCompletedAt).toBeNull();
      expect(status.durationMs).toBeNull();
    });

    it('throws UserNotFoundException for a non-existent user', () => {
      expect(() => collectionsService.getOnboardingStatus('no-such-user')).toThrow(
        UserNotFoundException,
      );
    });
  });
});
