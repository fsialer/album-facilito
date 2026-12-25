import { describe, expect, it } from 'vitest';
import { validationExceptionFactory } from './validation-exception.factory.js';
import { ValidationError } from 'class-validator';

function makeFieldError(
  property: string,
  constraints: Record<string, string>,
): ValidationError {
  const error = new ValidationError();
  error.property = property;
  error.constraints = constraints;
  return error;
}

describe('validationExceptionFactory', () => {
  it('produces a 400 BadRequestException with structured per-field errors', () => {
    const errors = [
      makeFieldError('stickerId', {
        required: 'stickerId is required',
      }),
    ];

    const exception = validationExceptionFactory(errors);

    expect(exception.getStatus()).toBe(400);
    const response = exception.getResponse() as {
      statusCode: number;
      message: string;
      errors: { field: string; messages: string[] }[];
    };
    expect(response.statusCode).toBe(400);
    expect(response.message).toBe('Validation failed');
    expect(response.errors).toEqual([
      { field: 'stickerId', messages: ['stickerId is required'] },
    ]);
  });

  it('maps multiple constraints on the same field into one entry', () => {
    const errors = [
      makeFieldError('stickerId', {
        required: 'stickerId is required',
        positive: 'stickerId must be a positive number',
      }),
    ];

    const exception = validationExceptionFactory(errors);
    const response = exception.getResponse() as {
      errors: { field: string; messages: string[] }[];
    };
    expect(response.errors).toEqual([
      {
        field: 'stickerId',
        messages: ['stickerId is required', 'stickerId must be a positive number'],
      },
    ]);
  });

  it('produces no field errors when there are no validation errors', () => {
    const exception = validationExceptionFactory([]);
    const response = exception.getResponse() as {
      errors: { field: string; messages: string[] }[];
    };
    expect(exception.getStatus()).toBe(400);
    expect(response.errors).toEqual([]);
  });
});
