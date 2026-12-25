import { DomainException } from './domain.exception.js';

/**
 * Thrown when a requested user does not exist. HTTP 404.
 */
export class UserNotFoundException extends DomainException {
  constructor(userId?: string | number) {
    super(userId ? `User with id ${userId} not found` : 'User not found', 404);
  }
}
