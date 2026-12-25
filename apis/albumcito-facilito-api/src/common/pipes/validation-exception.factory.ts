import { BadRequestException } from '@nestjs/common';
import { ValidationError } from 'class-validator';

/**
 * Transforms class-validator `ValidationError[]` into a `BadRequestException`
 * whose response carries structured, per-field error details:
 *
 * ```json
 * {
 *   "statusCode": 400,
 *   "message": "Validation failed",
 *   "errors": [
 *     { "field": "stickerId", "messages": ["stickerId is required"] }
 *   ]
 * }
 * ```
 *
 * The global HttpExceptionFilter adds `timestamp` and `path` and preserves
 * the `errors` array.
 */
export function validationExceptionFactory(errors: ValidationError[]): BadRequestException {
  const fieldErrors = errors.map((error) => ({
    field: error.property,
    messages: Object.values(error.constraints ?? {}),
  }));

  return new BadRequestException({
    statusCode: 400,
    message: 'Validation failed',
    errors: fieldErrors,
  });
}
