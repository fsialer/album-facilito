import { DomainException } from './domain.exception.js';

/**
 * Thrown when a requested album does not exist. HTTP 404.
 */
export class AlbumNotFoundException extends DomainException {
  constructor(albumId: number | string) {
    super(`Album with id ${albumId} not found`, 404);
  }
}
