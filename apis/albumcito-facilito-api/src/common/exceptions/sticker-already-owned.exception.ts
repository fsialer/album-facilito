import { DomainException } from './domain.exception.js';

/**
 * Thrown when a user tries to add a sticker they already own. HTTP 409.
 */
export class StickerAlreadyOwnedException extends DomainException {
  constructor(stickerId: number | string) {
    super(`Sticker with id ${stickerId} is already in the collection`, 409);
  }
}
