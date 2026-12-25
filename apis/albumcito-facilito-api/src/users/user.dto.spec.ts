import { describe, expect, it } from 'vitest';
import { validate } from 'class-validator';
import { CreateUserDto, LoginDto } from './user.dto.js';

function constraintsOf(errors: { constraints?: Record<string, string> }[]) {
  return Object.fromEntries(
    errors.map((error) => [error.property, Object.values(error.constraints ?? {})]),
  );
}

describe('CreateUserDto', () => {
  it('accepts a valid payload', async () => {
    const dto = Object.assign(new CreateUserDto(), {
      email: 'cody@example.com',
      name: 'Cody',
      password: 'secret123',
    });
    expect(await validate(dto)).toEqual([]);
  });

  it('produces field-level errors for an invalid payload', async () => {
    const dto = Object.assign(new CreateUserDto(), {
      email: 'not-an-email',
      name: '',
      password: '12',
    });
    const errors = await validate(dto);
    const byField = constraintsOf(errors);

    expect(byField.email).toContain('email must be a valid email address');
    expect(byField.name).toContain('name is required');
    expect(byField.password).toContain('password must be at least 6 characters');
  });
});

describe('LoginDto', () => {
  it('accepts a valid payload', async () => {
    const dto = Object.assign(new LoginDto(), {
      email: 'cody@example.com',
      password: 'secret123',
    });
    expect(await validate(dto)).toEqual([]);
  });

  it('produces field-level errors for an invalid payload', async () => {
    const dto = Object.assign(new LoginDto(), { email: 'not-an-email', password: '' });
    const errors = await validate(dto);
    const byField = constraintsOf(errors);

    expect(byField.email).toContain('email must be a valid email address');
    expect(byField.password).toContain('password is required');
  });
});
