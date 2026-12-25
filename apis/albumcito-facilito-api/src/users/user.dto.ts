import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { VALIDATION_MESSAGES } from '../common/validation-messages.js';

/**
 * User entity returned by the API (auth responses, collection ownership).
 */
export class User {
  id!: string;
  email!: string;
  name!: string;
  passwordHash!: string;
  onboarding!: boolean | null;
  createdAt!: number;
  onboardingCompletedAt!: number | null;
}

/**
 * DTO for creating a new user account (POST /auth/signup).
 */
export class CreateUserDto {
  @IsEmail({}, { message: VALIDATION_MESSAGES.email.invalid })
  email!: string;

  @IsNotEmpty({ message: VALIDATION_MESSAGES.name.required })
  @IsString({ message: VALIDATION_MESSAGES.name.mustBeString })
  name!: string;

  @IsNotEmpty({ message: VALIDATION_MESSAGES.password.required })
  @MinLength(6, { message: VALIDATION_MESSAGES.password.tooShort })
  password!: string;
}

/**
 * DTO for logging in (POST /auth/login).
 */
export class LoginDto {
  @IsEmail({}, { message: VALIDATION_MESSAGES.email.invalid })
  email!: string;

  @IsNotEmpty({ message: VALIDATION_MESSAGES.password.required })
  password!: string;
}
