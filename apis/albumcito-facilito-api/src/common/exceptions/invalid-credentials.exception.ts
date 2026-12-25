import { DomainException } from './domain.exception.js';

/**
 * Thrown when login credentials are invalid. HTTP 401 (instead of 404) to
 * avoid user enumeration via the login endpoint.
 */
export class InvalidCredentialsException extends DomainException {
  constructor() {
    super('Invalid email or password', 401);
  }
}
