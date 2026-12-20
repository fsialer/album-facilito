import { Injectable, NotFoundException } from '@nestjs/common';
import { Album, Sticker } from './album.dto.js';

const ALBUMS: Album[] = [
  {
    id: 1,
    title: 'Álbum de Cody: Aventuras',
    description: 'La primera colección de pegatinas de Cody.',
  },
  {
    id: 2,
    title: 'Álbum de Cody: Viajes',
    description: 'Cody viaja por el mundo.',
  },
  {
    id: 3,
    title: 'Álbum de Cody: Deportes',
    description: 'Cody y sus deportes favoritos.',
  },
];

const STICKERS: Sticker[] = [
  ...Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    albumId: 1,
    number: i + 1,
    imageUrl: `/stickers/album-1/${i + 1}.png`,
  })),
  ...Array.from({ length: 6 }, (_, i) => ({
    id: 7 + i,
    albumId: 2,
    number: i + 1,
    imageUrl: `/stickers/album-2/${i + 1}.png`,
  })),
  ...Array.from({ length: 6 }, (_, i) => ({
    id: 13 + i,
    albumId: 3,
    number: i + 1,
    imageUrl: `/stickers/album-3/${i + 1}.png`,
  })),
];

@Injectable()
export class AlbumsService {
  findAll(): Album[] {
    return ALBUMS;
  }

  findOne(albumId: number): Album | undefined {
    return ALBUMS.find((album) => album.id === albumId);
  }

  findStickersByAlbum(albumId: number): Sticker[] {
    const album = this.findOne(albumId);
    if (!album) {
      throw new NotFoundException(`Album with id ${albumId} not found`);
    }
    return STICKERS.filter((sticker) => sticker.albumId === albumId);
  }
}
