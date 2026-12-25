import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { VALIDATION_MESSAGES } from '../common/validation-messages.js';

/**
 * User entity returned by the API (auth responses, collection ownership).
 */
export class User {
  @ApiProperty({ type: String, description: 'User identifier', example: '1' })
  id!: string;

  @ApiProperty({ type: String, description: 'User email address', example: 'ana@example.com' })
  email!: string;

  @ApiProperty({ type: String, description: 'User display name', example: 'Ana' })
  name!: string;

  @ApiProperty({ type: String, description: 'Hashed password (never returned to the client)' })
  passwordHash!: string;

  @ApiPropertyOptional({
    type: Boolean,
    description: 'Whether the user has completed onboarding',
    example: false,
  })
  onboarding!: boolean | null;

  @ApiProperty({ type: Number, description: 'Account creation timestamp (ms)', example: 1735089600000 })
  createdAt!: number;

  @ApiPropertyOptional({
    type: Number,
    description: 'Timestamp when onboarding was completed (ms), or null',
    example: 1735093200000,
  })
  onboardingCompletedAt!: number | null;
}

/**
 * DTO for creating a new user account (POST /auth/signup).
 */
export class CreateUserDto {
  @ApiProperty({ type: String, description: 'User email address', example: 'ana@example.com' })
  @IsEmail({}, { message: VALIDATION_MESSAGES.email.invalid })
  email!: string;

  @ApiProperty({ type: String, description: 'User display name', example: 'Ana' })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.name.required })
  @IsString({ message: VALIDATION_MESSAGES.name.mustBeString })
  name!: string;

  @ApiProperty({ type: String, description: 'User password (min 6 characters)', example: 'password123' })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.password.required })
  @MinLength(6, { message: VALIDATION_MESSAGES.password.tooShort })
  password!: string;
}

/**
 * DTO for logging in (POST /auth/login).
 */
export class LoginDto {
  @ApiProperty({ type: String, description: 'User email address', example: 'ana@example.com' })
  @IsEmail({}, { message: VALIDATION_MESSAGES.email.invalid })
  email!: string;

  @ApiProperty({ type: String, description: 'User password', example: 'password123' })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.password.required })
  password!: string;
}
