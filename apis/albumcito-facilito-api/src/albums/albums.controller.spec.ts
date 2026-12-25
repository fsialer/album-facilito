import { describe, expect, it } from 'vitest';
import { AlbumsController } from './albums.controller.js';
import { AlbumsService } from './albums.service.js';
import {
  AlbumNotFoundException,
  StickerNotFoundException,
} from '../common/exceptions/index.js';

describe('AlbumsController engagement endpoints', () => {
  it('GET /albums/top-stickers returns stickers ordered by like count', () => {
    const service = new AlbumsService();
    service.likeSticker(1, 1);
    service.likeSticker(3, 1);
    service.likeSticker(3, 1);
    const controller = new AlbumsController(service);

    const top = controller.findTopStickers();
    expect(top[0].id).toBe(3);
    expect(top[0].likeCount).toBe(2);
    expect(top[1].id).toBe(1);
    expect(top[1].likeCount).toBe(1);
  });

  it('GET /albums/top-liked-albums returns albums ordered by like count', () => {
    const service = new AlbumsService();
    service.likeAlbum(2);
    service.likeAlbum(1);
    service.likeAlbum(1);
    const controller = new AlbumsController(service);

    const top = controller.findTopLikedAlbums();
    expect(top[0].id).toBe(1);
    expect(top[0].likeCount).toBe(2);
    expect(top[1].id).toBe(2);
    expect(top[1].likeCount).toBe(1);
  });

  it('POST /albums/:id/like increments and returns like count', () => {
    const service = new AlbumsService();
    const controller = new AlbumsController(service);

    const result = controller.likeAlbum('1');
    expect(result.likeCount).toBe(1);

    const result2 = controller.likeAlbum('1');
    expect(result2.likeCount).toBe(2);
  });

  it('POST /albums/:id/unlike decrements and returns like count', () => {
    const service = new AlbumsService();
    service.likeAlbum(1);
    service.likeAlbum(1);
    const controller = new AlbumsController(service);

    const result = controller.unlikeAlbum('1');
    expect(result.likeCount).toBe(1);
  });

  it('POST /albums/:id/stickers/:stickerId/like increments and returns like count', () => {
    const service = new AlbumsService();
    const controller = new AlbumsController(service);

    const result = controller.likeSticker('1', '2');
    expect(result.likeCount).toBe(1);

    const result2 = controller.likeSticker('1', '2');
    expect(result2.likeCount).toBe(2);
  });

  it('POST /albums/:id/stickers/:stickerId/unlike decrements and returns like count', () => {
    const service = new AlbumsService();
    service.likeSticker(2, 1);
    service.likeSticker(2, 1);
    const controller = new AlbumsController(service);

    const result = controller.unlikeSticker('1', '2');
    expect(result.likeCount).toBe(1);
  });

  it('returns 404 for liking a nonexistent album', () => {
    const service = new AlbumsService();
    const controller = new AlbumsController(service);

    expect(() => controller.likeAlbum('999')).toThrow(AlbumNotFoundException);
  });

  it('returns 404 for liking a nonexistent sticker', () => {
    const service = new AlbumsService();
    const controller = new AlbumsController(service);

    expect(() => controller.likeSticker('1', '999')).toThrow(StickerNotFoundException);
  });

  it('returns 404 for liking a sticker that does not belong to the given album', () => {
    const service = new AlbumsService();
    const controller = new AlbumsController(service);

    // Sticker 7 belongs to album 2, not album 1.
    expect(() => controller.likeSticker('1', '7')).toThrow(StickerNotFoundException);
  });

  it('returns 404 for unliking a sticker that does not belong to the given album', () => {
    const service = new AlbumsService();
    const controller = new AlbumsController(service);

    // Sticker 7 belongs to album 2, not album 1.
    expect(() => controller.unlikeSticker('1', '7')).toThrow(StickerNotFoundException);
  });

  it('returns 404 for liking a sticker through a nonexistent album', () => {
    const service = new AlbumsService();
    const controller = new AlbumsController(service);

    // Sticker 1 exists but does not belong to album 999 -> StickerNotFoundException.
    expect(() => controller.likeSticker('999', '1')).toThrow(StickerNotFoundException);
  });

  it('GET /albums/random-sticker returns a single sticker', () => {
    const service = new AlbumsService();
    const controller = new AlbumsController(service);

    const result = controller.findRandomSticker();
    expect('id' in result).toBe(true);
    expect('number' in result).toBe(true);
    expect('albumId' in result).toBe(true);
  });
});
