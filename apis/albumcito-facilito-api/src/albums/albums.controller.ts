import {
  Controller,
  Get,
  Post,
  Param,
} from '@nestjs/common';
import { AlbumsService } from './albums.service.js';
import { Album, Sticker } from './album.dto.js';
import {
  AlbumNotFoundException,
  StickerNotFoundException,
} from '../common/exceptions/index.js';

@Controller('albums')
export class AlbumsController {
  constructor(private readonly albumsService: AlbumsService) {}

  @Get()
  findAll(): Album[] {
    return this.albumsService.findAll();
  }

  @Get('top-stickers')
  findTopStickers(): Sticker[] {
    return this.albumsService.findTopStickers();
  }

  @Get('random-sticker')
  findRandomSticker(): Sticker {
    const sticker = this.albumsService.findRandomSticker();
    if (!sticker) {
      throw new StickerNotFoundException('random');
    }
    return sticker;
  }

  @Get('top-liked-albums')
  findTopLikedAlbums(): Album[] {
    return this.albumsService.findTopLikedAlbums();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Album {
    const albumId = Number(id);
    if (!Number.isFinite(albumId)) {
      throw new AlbumNotFoundException(`Invalid album id: ${id}`);
    }
    return this.albumsService.findOne(albumId);
  }

  @Get(':id/stickers')
  findStickers(@Param('id') id: string): Sticker[] {
    const albumId = Number(id);
    if (!Number.isFinite(albumId)) {
      throw new AlbumNotFoundException(`Invalid album id: ${id}`);
    }
    return this.albumsService.findStickersByAlbum(albumId);
  }

  @Post(':id/like')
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
