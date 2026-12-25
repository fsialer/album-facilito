import { IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

/**
 * DTO for adding a sticker to a user's collection.
 *
 * Converted from a plain interface to a class with class-validator decorators
 * so the global ValidationPipe can validate and transform the request body.
 */
export class AddStickerDto {
  @IsNotEmpty({ message: 'stickerId is required' })
  @IsNumber({}, { message: 'stickerId must be a number' })
  @IsPositive({ message: 'stickerId must be a positive number' })
  stickerId!: number;
}
