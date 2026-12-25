import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsPositive } from 'class-validator';
import { VALIDATION_MESSAGES } from '../common/validation-messages.js';

/**
 * DTO for adding a sticker to a user's collection.
 *
 * Converted from a plain interface to a class with class-validator decorators
 * so the global ValidationPipe can validate and transform the request body.
 */
export class AddStickerDto {
  @ApiProperty({ type: Number, description: 'Identifier of the sticker to add', example: 4 })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.stickerId.required })
  @IsNumber({}, { message: VALIDATION_MESSAGES.stickerId.mustBeNumber })
  @IsPositive({ message: VALIDATION_MESSAGES.stickerId.mustBePositive })
  stickerId!: number;
}
