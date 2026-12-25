import { HttpException } from '@nestjs/common';

/**
 * Base exception for domain errors in the Albumcito Facilito API.
 *
 * All domain exceptions carry a human-readable `message` and an HTTP
 * `statusCode`. The body is `{ statusCode, message }`; the global
 * HttpExceptionFilter adds `timestamp` and `path` and preserves any extra
 * fields (e.g. `errors` from validation exceptions).
 */
export class DomainException extends HttpException {
  constructor(message: string, statusCode: number) {
    super({ statusCode, message }, statusCode);
  }
}
