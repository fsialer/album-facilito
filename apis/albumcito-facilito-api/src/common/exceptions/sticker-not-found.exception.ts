import { DomainException } from './domain.exception.js';

/**
 * Thrown when a requested sticker does not exist (or does not belong to the
 * given album). HTTP 404.
 */
export class StickerNotFoundException extends DomainException {
  constructor(stickerId: number | string) {
    super(`Sticker with id ${stickerId} not found`, 404);
  }
}
