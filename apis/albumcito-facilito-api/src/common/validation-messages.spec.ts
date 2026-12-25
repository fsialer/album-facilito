import { describe, expect, it } from 'vitest';
import { VALIDATION_MESSAGES } from './validation-messages.js';

describe('VALIDATION_MESSAGES', () => {
  it('defines constants for email, name, password, and stickerId', () => {
    expect(VALIDATION_MESSAGES.email.required).toBe('email is required');
    expect(VALIDATION_MESSAGES.email.invalid).toBe('email must be a valid email address');
    expect(VALIDATION_MESSAGES.name.required).toBe('name is required');
    expect(VALIDATION_MESSAGES.password.required).toBe('password is required');
    expect(VALIDATION_MESSAGES.password.tooShort).toBe('password must be at least 6 characters');
    expect(VALIDATION_MESSAGES.stickerId.required).toBe('stickerId is required');
    expect(VALIDATION_MESSAGES.stickerId.mustBeNumber).toBe('stickerId must be a number');
    expect(VALIDATION_MESSAGES.stickerId.mustBePositive).toBe('stickerId must be a positive number');
  });
});
