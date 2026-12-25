import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Album entity returned by the API.
 *
 * Converted from an interface to a class decorated with @ApiProperty so
 * NestJS Swagger can generate an OpenAPI schema for it. Runtime instances
 * are still plain object literals (see albums.service.ts); the class only
 * provides the decorator metadata used for documentation.
 */
export class Album {
  @ApiProperty({ type: Number, description: 'Album identifier', example: 1 })
  id!: number;

  @ApiProperty({ type: String, description: 'Album title', example: 'Álbum de Cody: Aventuras' })
  title!: string;

  @ApiPropertyOptional({
    type: String,
    description: 'Album description',
    example: 'La primera colección de pegatinas de Cody.',
  })
  description?: string;

  @ApiPropertyOptional({ type: Number, description: 'Number of likes', example: 5 })
  likeCount?: number;
}

/**
 * Sticker entity returned by the API.
 *
 * Same approach as Album: a class with @ApiProperty decorators so Swagger
 * can generate an OpenAPI schema, while the service keeps returning plain
 * object literals at runtime.
 */
export class Sticker {
  @ApiProperty({ type: Number, description: 'Sticker identifier', example: 1 })
  id!: number;

  @ApiProperty({
    type: Number,
    description: 'Album identifier this sticker belongs to',
    example: 1,
  })
  albumId!: number;

  @ApiProperty({
    type: Number,
    description: 'Sticker number within the album',
    example: 1,
  })
  number!: number;

  @ApiPropertyOptional({
    type: String,
    description: 'Image URL',
    example: '/stickers/album-1/1.png',
  })
  imageUrl?: string;

  @ApiPropertyOptional({ type: Number, description: 'Number of likes', example: 3 })
  likeCount?: number;
}
