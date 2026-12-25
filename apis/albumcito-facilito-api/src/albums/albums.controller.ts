import {
  Controller,
  Get,
  Post,
  Param,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AlbumsService } from './albums.service.js';
import { Album, Sticker } from './album.dto.js';
import {
  AlbumNotFoundException,
  StickerNotFoundException,
} from '../common/exceptions/index.js';

const LIKE_COUNT_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    likeCount: { type: 'number', example: 5 },
  },
  required: ['likeCount'],
};

@ApiTags('albums')
@Controller('albums')
export class AlbumsController {
  constructor(private readonly albumsService: AlbumsService) {}

  @Get()
  @ApiOperation({
    summary: 'List all albums',
    description: 'Returns the list of Cody\'s albums. Successful responses are wrapped in the standard { data, timestamp } envelope.',
  })
  @ApiResponse({
    status: 200,
    description: 'List of albums',
    type: [Album],
  })
  findAll(): Album[] {
    return this.albumsService.findAll();
  }

  @Get('top-stickers')
  @ApiOperation({
    summary: 'Top stickers',
    description: 'Returns stickers ordered by like count (descending).',
  })
  @ApiResponse({
    status: 200,
    description: 'List of stickers',
    type: [Sticker],
  })
  findTopStickers(): Sticker[] {
    return this.albumsService.findTopStickers();
  }

  @Get('random-sticker')
  @ApiOperation({
    summary: 'Random sticker',
    description: 'Returns one sticker chosen at random from the collection.',
  })
  @ApiResponse({
    status: 200,
    description: 'A random sticker',
    type: Sticker,
  })
  @ApiResponse({ status: 404, description: 'No stickers available' })
  findRandomSticker(): Sticker {
    const sticker = this.albumsService.findRandomSticker();
    if (!sticker) {
      throw new StickerNotFoundException('random');
    }
    return sticker;
  }

  @Get('top-liked-albums')
  @ApiOperation({
    summary: 'Top liked albums',
    description: 'Returns albums ordered by like count (descending).',
  })
  @ApiResponse({
    status: 200,
    description: 'List of albums',
    type: [Album],
  })
  findTopLikedAlbums(): Album[] {
    return this.albumsService.findTopLikedAlbums();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get an album by id',
    description: 'Returns a single album by its identifier.',
  })
  @ApiParam({ name: 'id', type: Number, description: 'Album identifier', example: 1 })
  @ApiResponse({ status: 200, description: 'The requested album', type: Album })
  @ApiResponse({ status: 404, description: 'Album not found' })
  findOne(@Param('id') id: string): Album {
    const albumId = Number(id);
    if (!Number.isFinite(albumId)) {
      throw new AlbumNotFoundException(`Invalid album id: ${id}`);
    }
    return this.albumsService.findOne(albumId);
  }

  @Get(':id/stickers')
  @ApiOperation({
    summary: 'Get stickers of an album',
    description: 'Returns all stickers belonging to the given album.',
  })
  @ApiParam({ name: 'id', type: Number, description: 'Album identifier', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'List of stickers in the album',
    type: [Sticker],
  })
  @ApiResponse({ status: 404, description: 'Album not found' })
  findStickers(@Param('id') id: string): Sticker[] {
    const albumId = Number(id);
    if (!Number.isFinite(albumId)) {
      throw new AlbumNotFoundException(`Invalid album id: ${id}`);
    }
    return this.albumsService.findStickersByAlbum(albumId);
  }

  @Post(':id/like')
  @ApiOperation({
    summary: 'Like an album',
    description: 'Increments the like count of the given album.',
  })
  @ApiParam({ name: 'id', type: Number, description: 'Album identifier', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Updated like count',
    schema: LIKE_COUNT_RESPONSE_SCHEMA,
  })
  @ApiResponse({ status: 404, description: 'Album not found' })
  likeAlbum(@Param('id') id: string): { likeCount: number } {
    const albumId = Number(id);
    if (!Number.isFinite(albumId)) {
      throw new AlbumNotFoundException(`Invalid album id: ${id}`);
    }
    const ok = this.albumsService.likeAlbum(albumId);
    if (!ok) {
      throw new AlbumNotFoundException(`Album with id ${albumId} not found`);
    }
    return { likeCount: this.albumsService.findOne(albumId)!.likeCount ?? 0 };
  }

  @Post(':id/unlike')
  @ApiOperation({
    summary: 'Unlike an album',
    description: 'Decrements the like count of the given album.',
  })
  @ApiParam({ name: 'id', type: Number, description: 'Album identifier', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Updated like count',
    schema: LIKE_COUNT_RESPONSE_SCHEMA,
  })
  @ApiResponse({ status: 404, description: 'Album not found' })
  unlikeAlbum(@Param('id') id: string): { likeCount: number } {
    const albumId = Number(id);
    if (!Number.isFinite(albumId)) {
      throw new AlbumNotFoundException(`Invalid album id: ${id}`);
    }
    const ok = this.albumsService.unlikeAlbum(albumId);
    if (!ok) {
      throw new AlbumNotFoundException(`Album with id ${albumId} not found`);
    }
    return { likeCount: this.albumsService.findOne(albumId)!.likeCount ?? 0 };
  }

  @Post(':id/stickers/:stickerId/like')
  @ApiOperation({
    summary: 'Like a sticker',
    description: 'Increments the like count of the given sticker within the given album.',
  })
  @ApiParam({ name: 'id', type: Number, description: 'Album identifier', example: 1 })
  @ApiParam({
    name: 'stickerId',
    type: Number,
    description: 'Sticker identifier',
    example: 4,
  })
  @ApiResponse({
    status: 200,
    description: 'Updated like count',
    schema: LIKE_COUNT_RESPONSE_SCHEMA,
  })
  @ApiResponse({ status: 404, description: 'Sticker not found in album' })
  likeSticker(
    @Param('id') id: string,
    @Param('stickerId') stickerId: string,
  ): { likeCount: number } {
    const albumId = Number(id);
    const sId = Number(stickerId);
    if (!Number.isFinite(albumId) || !Number.isFinite(sId)) {
      throw new AlbumNotFoundException('Invalid album or sticker id');
    }
    const ok = this.albumsService.likeSticker(sId, albumId);
    if (!ok) {
      throw new StickerNotFoundException(
        `Sticker with id ${sId} not found in album ${albumId}`,
      );
    }
    return { likeCount: this.albumsService.findSticker(sId)!.likeCount ?? 0 };
  }

  @Post(':id/stickers/:stickerId/unlike')
  @ApiOperation({
    summary: 'Unlike a sticker',
    description: 'Decrements the like count of the given sticker within the given album.',
  })
  @ApiParam({ name: 'id', type: Number, description: 'Album identifier', example: 1 })
  @ApiParam({
    name: 'stickerId',
    type: Number,
    description: 'Sticker identifier',
    example: 4,
  })
  @ApiResponse({
    status: 200,
    description: 'Updated like count',
    schema: LIKE_COUNT_RESPONSE_SCHEMA,
  })
  @ApiResponse({ status: 404, description: 'Sticker not found in album' })
  unlikeSticker(
    @Param('id') id: string,
    @Param('stickerId') stickerId: string,
  ): { likeCount: number } {
    const albumId = Number(id);
    const sId = Number(stickerId);
    if (!Number.isFinite(albumId) || !Number.isFinite(sId)) {
      throw new AlbumNotFoundException('Invalid album or sticker id');
    }
    const ok = this.albumsService.unlikeSticker(sId, albumId);
    if (!ok) {
      throw new StickerNotFoundException(
        `Sticker with id ${sId} not found in album ${albumId}`,
      );
    }
    return { likeCount: this.albumsService.findSticker(sId)!.likeCount ?? 0 };
  }
}
