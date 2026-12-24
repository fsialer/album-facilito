import { Injectable, NotFoundException } from '@nestjs/common';
import { Album, Sticker } from './album.dto.js';

const ALBUMS: Album[] = [
  {
    id: 1,
    title: 'Álbum de Cody: Aventuras',
    description: 'La primera colección de pegatinas de Cody.',
    likeCount: 0,
  },
  {
    id: 2,
    title: 'Álbum de Cody: Viajes',
    description: 'Cody viaja por el mundo.',
    likeCount: 0,
  },
  {
    id: 3,
    title: 'Álbum de Cody: Deportes',
    description: 'Cody y sus deportes favoritos.',
    likeCount: 0,
  },
];

const STICKERS: Sticker[] = [
  ...Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    albumId: 1,
    number: i + 1,
    imageUrl: `/stickers/album-1/${i + 1}.png`,
    likeCount: 0,
  })),
  ...Array.from({ length: 6 }, (_, i) => ({
    id: 7 + i,
    albumId: 2,
    number: i + 1,
    imageUrl: `/stickers/album-2/${i + 1}.png`,
    likeCount: 0,
  })),
  ...Array.from({ length: 6 }, (_, i) => ({
    id: 13 + i,
    albumId: 3,
    number: i + 1,
    imageUrl: `/stickers/album-3/${i + 1}.png`,
    likeCount: 0,
  })),
];

@Injectable()
export class AlbumsService {
  /** Like counts keyed by album id. */
  private albumLikes = new Map<number, number>();
  /** Like counts keyed by sticker id. */
  private stickerLikes = new Map<number, number>();

  findAll(): Album[] {
    return ALBUMS.map((album) => ({
      ...album,
      likeCount: this.albumLikes.get(album.id) ?? 0,
    }));
  }

  findOne(albumId: number): Album | undefined {
    const album = ALBUMS.find((album) => album.id === albumId);
    if (!album) {
      throw new NotFoundException(`Album with id ${albumId} not found`);
    }
    return { ...album, likeCount: this.albumLikes.get(albumId) ?? 0 };
  }

  findStickersByAlbum(albumId: number): Sticker[] {
    const album = this.findOne(albumId);
    if (!album) {
      throw new NotFoundException(`Album with id ${albumId} not found`);
    }
    return STICKERS.filter((sticker) => sticker.albumId === albumId).map((sticker) => ({
      ...sticker,
      likeCount: this.stickerLikes.get(sticker.id) ?? 0,
    }));
  }

  findSticker(stickerId: number): Sticker | undefined {
    const sticker = STICKERS.find((sticker) => sticker.id === stickerId);
    if (!sticker) {
      return undefined;
    }
    return { ...sticker, likeCount: this.stickerLikes.get(stickerId) ?? 0 };
  }

  /** Returns one sticker chosen at random from the collection, or undefined if empty. */
  findRandomSticker(): Sticker | undefined {
    if (STICKERS.length === 0) {
      return undefined;
    }
    const random = STICKERS[Math.floor(Math.random() * STICKERS.length)];
    return { ...random, likeCount: this.stickerLikes.get(random.id) ?? 0 };
  }

  /** Top stickers ordered by like count descending. */
  findTopStickers(): Sticker[] {
    return STICKERS.map((sticker) => ({
      ...sticker,
      likeCount: this.stickerLikes.get(sticker.id) ?? 0,
    })).sort((a, b) => b.likeCount - a.likeCount);
  }

  /** Top albums ordered by like count descending. */
  findTopLikedAlbums(): Album[] {
    return ALBUMS.map((album) => ({
      ...album,
      likeCount: this.albumLikes.get(album.id) ?? 0,
    })).sort((a, b) => b.likeCount - a.likeCount);
  }

  /** Like an album. Returns true if the album exists. */
  likeAlbum(albumId: number): boolean {
    const album = ALBUMS.find((a) => a.id === albumId);
    if (!album) {
      return false;
    }
    this.albumLikes.set(albumId, (this.albumLikes.get(albumId) ?? 0) + 1);
    return true;
  }

  /** Unlike an album. Returns true if the album exists and had a like to remove. */
  unlikeAlbum(albumId: number): boolean {
    const album = ALBUMS.find((a) => a.id === albumId);
    if (!album) {
      return false;
    }
    const current = this.albumLikes.get(albumId) ?? 0;
    if (current === 0) {
      return false;
    }
    this.albumLikes.set(albumId, current - 1);
    return true;
  }

  /** Like a sticker. Returns true if the sticker exists and belongs to the given album. */
  likeSticker(stickerId: number, albumId: number): boolean {
    const sticker = STICKERS.find((s) => s.id === stickerId);
    if (!sticker || sticker.albumId !== albumId) {
      return false;
    }
    this.stickerLikes.set(stickerId, (this.stickerLikes.get(stickerId) ?? 0) + 1);
    return true;
  }

  /** Unlike a sticker. Returns true if the sticker exists, belongs to the given album, and had a like to remove. */
  unlikeSticker(stickerId: number, albumId: number): boolean {
    const sticker = STICKERS.find((s) => s.id === stickerId);
    if (!sticker || sticker.albumId !== albumId) {
      return false;
    }
    const current = this.stickerLikes.get(stickerId) ?? 0;
    if (current === 0) {
      return false;
    }
    this.stickerLikes.set(stickerId, current - 1);
    return true;
  }
}
