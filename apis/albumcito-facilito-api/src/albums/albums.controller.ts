import {
  Controller,
  Get,
  Param,
  NotFoundException,
} from '@nestjs/common';
import { AlbumsService } from './albums.service.js';
import { Album, Sticker } from './album.dto.js';

@Controller('albums')
export class AlbumsController {
  constructor(private readonly albumsService: AlbumsService) {}

  @Get()
  findAll(): Album[] {
    return this.albumsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Album {
    const albumId = Number(id);
    if (!Number.isFinite(albumId)) {
      throw new NotFoundException(`Invalid album id: ${id}`);
    }
    const album = this.albumsService.findOne(albumId);
    if (!album) {
      throw new NotFoundException(`Album with id ${albumId} not found`);
    }
    return album;
  }

  @Get(':id/stickers')
  findStickers(@Param('id') id: string): Sticker[] {
    const albumId = Number(id);
    if (!Number.isFinite(albumId)) {
      throw new NotFoundException(`Invalid album id: ${id}`);
    }
    return this.albumsService.findStickersByAlbum(albumId);
  }
}
