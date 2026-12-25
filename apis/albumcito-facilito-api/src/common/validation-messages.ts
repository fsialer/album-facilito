/**
 * Centralized validation messages.
 *
 * Every class-validator decorator in a request DTO should reference these
 * constants so validation error wording is consistent across the API and can
 * be updated or translated from a single place.
 */
export const VALIDATION_MESSAGES = {
  email: {
    required: 'email is required',
    invalid: 'email must be a valid email address',
  },
  name: {
    required: 'name is required',
    mustBeString: 'name must be a string',
  },
  password: {
    required: 'password is required',
    tooShort: 'password must be at least 6 characters',
  },
  stickerId: {
    required: 'stickerId is required',
    mustBeNumber: 'stickerId must be a number',
    mustBePositive: 'stickerId must be a positive number',
  },
} as const;

export type ValidationMessageKey = keyof typeof VALIDATION_MESSAGES;
