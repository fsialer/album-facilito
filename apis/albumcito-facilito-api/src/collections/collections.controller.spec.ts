import { describe, expect, it, vi, beforeEach } from 'vitest';
import {
  StickerNotFoundException,
  StickerAlreadyOwnedException,
} from '../common/exceptions/index.js';
import { CollectionsController } from './collections.controller.js';
import { CollectionsService } from './collections.service.js';
import { Sticker } from '../albums/album.dto.js';

describe('CollectionsController', () => {
  let controller: CollectionsController;
  let mockService: CollectionsService;

  const mockSticker: Sticker = {
    id: 1,
    albumId: 1,
    number: 1,
    imageUrl: '/stickers/album-1/1.png',
    likeCount: 0,
  };

  beforeEach(() => {
    mockService = {
      findOwnedStickers: vi.fn(),
      addSticker: vi.fn(),
      getOnboardingStatus: vi.fn(),
    } as unknown as CollectionsService;

    controller = new CollectionsController(mockService);
  });

  describe('mine (GET /collections/me)', () => {
    it('returns owned stickers for an authenticated user', () => {
      mockService.findOwnedStickers.mockReturnValue([mockSticker]);

      const result = controller.mine('user-1');

      expect(result).toEqual({ stickers: [mockSticker] });
      expect(mockService.findOwnedStickers).toHaveBeenCalledWith('user-1');
    });
  });

  describe('onboarding (GET /collections/me/onboarding)', () => {
    it('returns onboarding status for an authenticated user', () => {
      const status = {
        onboarding: false,
        createdAt: 1000,
        onboardingCompletedAt: 2000,
        durationMs: 1000,
      };
      mockService.getOnboardingStatus.mockReturnValue(status);

      const result = controller.onboarding('user-1');

      expect(result).toEqual(status);
      expect(mockService.getOnboardingStatus).toHaveBeenCalledWith('user-1');
    });
  });

  describe('add (POST /collections/me/stickers)', () => {
    it('adds a sticker and returns the updated collection', async () => {
      mockService.addSticker.mockResolvedValue([mockSticker]);

      const result = await controller.add('user-1', { stickerId: 1 });

      expect(result).toEqual({ stickers: [mockSticker] });
      expect(mockService.addSticker).toHaveBeenCalledWith('user-1', 1);
    });

    it('propagates StickerNotFoundException when the sticker does not exist', async () => {
      mockService.addSticker.mockRejectedValue(new StickerNotFoundException(999));

      await expect(controller.add('user-1', { stickerId: 999 })).rejects.toThrow(
        StickerNotFoundException,
      );
    });

    it('propagates StickerAlreadyOwnedException when the sticker is already owned', async () => {
      mockService.addSticker.mockRejectedValue(new StickerAlreadyOwnedException(1));

      await expect(controller.add('user-1', { stickerId: 1 })).rejects.toThrow(
        StickerAlreadyOwnedException,
      );
    });
  });
});
