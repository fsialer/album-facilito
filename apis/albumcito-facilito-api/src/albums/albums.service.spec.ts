import { describe, expect, it } from 'vitest';
import { AlbumsService } from './albums.service.js';

describe('AlbumsService likes', () => {
  it('starts with zero likes on all albums and stickers', () => {
    const service = new AlbumsService();
    const albums = service.findAll();
    const stickers = service.findStickersByAlbum(1);

    albums.forEach((album) => {
      expect(album.likeCount).toBe(0);
    });
    stickers.forEach((sticker) => {
      expect(sticker.likeCount).toBe(0);
    });
  });

  it('liking an album increments its like count', () => {
    const service = new AlbumsService();
    expect(service.likeAlbum(1)).toBe(true);

    const album = service.findOne(1);
    expect(album?.likeCount).toBe(1);
  });

  it('unliking an album decrements its like count', () => {
    const service = new AlbumsService();
    service.likeAlbum(1);
    service.likeAlbum(1);
    expect(service.unlikeAlbum(1)).toBe(true);

    const album = service.findOne(1);
    expect(album?.likeCount).toBe(1);
  });

  it('liking a sticker increments its like count', () => {
    const service = new AlbumsService();
    expect(service.likeSticker(1, 1)).toBe(true);

    const sticker = service.findSticker(1);
    expect(sticker?.likeCount).toBe(1);
  });

  it('unliking a sticker decrements its like count', () => {
    const service = new AlbumsService();
    service.likeSticker(2, 1);
    service.likeSticker(2, 1);
    expect(service.unlikeSticker(2, 1)).toBe(true);

    const sticker = service.findSticker(2);
    expect(sticker?.likeCount).toBe(1);
  });

  it('returns false for liking a nonexistent album', () => {
    const service = new AlbumsService();
    expect(service.likeAlbum(999)).toBe(false);
  });

  it('returns false for unliking a nonexistent sticker', () => {
    const service = new AlbumsService();
    expect(service.unlikeSticker(999, 1)).toBe(false);
  });

  it('returns false for liking a sticker that does not belong to the given album', () => {
    const service = new AlbumsService();
    // Sticker 7 belongs to album 2, not album 1.
    expect(service.likeSticker(7, 1)).toBe(false);
    expect(service.findSticker(7)!.likeCount).toBe(0);
  });

  it('returns false for unliking a sticker that does not belong to the given album', () => {
    const service = new AlbumsService();
    // Sticker 7 belongs to album 2, not album 1.
    expect(service.unlikeSticker(7, 1)).toBe(false);
  });

  it('returns false for liking a nonexistent sticker in any album', () => {
    const service = new AlbumsService();
    expect(service.likeSticker(999, 1)).toBe(false);
  });

  it('findTopStickers returns stickers ordered by like count descending', () => {
    const service = new AlbumsService();
    service.likeSticker(1, 1);
    service.likeSticker(3, 1);
    service.likeSticker(3, 1);

    const top = service.findTopStickers();
    expect(top[0].id).toBe(3);
    expect(top[0].likeCount).toBe(2);
    expect(top[1].id).toBe(1);
    expect(top[1].likeCount).toBe(1);
  });

  it('findTopLikedAlbums returns albums ordered by like count descending', () => {
    const service = new AlbumsService();
    service.likeAlbum(2);
    service.likeAlbum(1);
    service.likeAlbum(1);

    const top = service.findTopLikedAlbums();
    expect(top[0].id).toBe(1);
    expect(top[0].likeCount).toBe(2);
    expect(top[1].id).toBe(2);
    expect(top[1].likeCount).toBe(1);
  });

  it('findRandomSticker returns a sticker with id, number, and albumId', () => {
    const service = new AlbumsService();
    const sticker = service.findRandomSticker();

    expect(sticker).toBeDefined();
    expect(sticker!.id).toBeGreaterThan(0);
    expect(sticker!.number).toBeGreaterThan(0);
    expect(sticker!.albumId).toBeGreaterThan(0);
  });
});
